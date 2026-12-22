/**
 * Seguimiento del pago de la reserva (Oriol, 2026-11-23, caso Sara PT27-001).
 *
 * Plazo de 7 días desde la reserva («Plazo pago»):
 *   día 0  email de reserva con el plazo (Code.gs)
 *   día 3  recordatorio
 *   día 7  «hoy es el último día» + aviso interno a Oriol («mañana se anula si no apuntas el pago»)
 *   día 8  email de reserva anulada · Estado = Cancelada (la plaza se libera sola) · Resultado = Anulada por impago
 * Se para en cuanto hay importe en «Pago reserva €» (Estado → Reserva pagada, email de pago recibido)
 * o si «Resultado reserva» dice «Pausado».
 * También basta con poner Estado = «Reserva pagada» (Oriol, 3-dic): si «Pago reserva €» está vacío se rellena
 * con 100 €, la fecha de hoy y «Revolut» (si no hay fecha o método), solo en esa fila.
 * Habitación compartida = una sola reserva: los avisos van a quien no ha pagado; si nadie ha pagado se anulan
 * los dos; si solo ha pagado uno, NO se anula nada y se avisa a Oriol para que decida.
 * Historial completo en la pestaña «Seguimiento pagos».
 *
 * Columnas nuevas en Viajeros: «Plazo pago», «Avisos pago», «Resultado reserva».
 * Activador: revisarPagos() cada día a las 9:00 y a las 21:00 (Madrid) → instalarPagos().
 */
const PLAZO_DIAS = 7;
const DIA_RECORDATORIO = 3;
const WA_TEXTO = '+34 686 17 63 86';
const WA_LINK = 'https://wa.me/34686176386';
const COLS_PAGO = ['Plazo pago', 'Avisos pago', 'Resultado reserva'];
// Oriol 2026-12-03 (opción A): si pone Estado = «Reserva pagada» sin importe, se rellena solo con estos valores.
const RESERVA_EUR = 100;
const METODO_DEFECTO = 'Revolut';

function plazoPago_(desde) {
  const d = new Date(desde.getFullYear(), desde.getMonth(), desde.getDate());
  d.setDate(d.getDate() + PLAZO_DIAS);
  return d;
}
const DIAS_SEMANA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
function fechaLargaDia_(d) { d = new Date(d); return DIAS_SEMANA[d.getDay()] + ' ' + d.getDate() + ' de ' + MONTHS[d.getMonth()]; }
function dia_(d) { d = new Date(d); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); }
function hoy_() { return dia_(new Date()); }
function dm_(d) { return Utilities.formatDate(new Date(d), 'Europe/Madrid', 'dd/MM'); }

function instalarPagos() {
  ScriptApp.getProjectTriggers().filter((t) => t.getHandlerFunction() === 'revisarPagos').forEach((t) => ScriptApp.deleteTrigger(t));
  // Oriol 6-dic-2026: dos veces al día (9:00 y 21:00) para que un pago apuntado durante el día llegue al CRM y al bot
  // esa misma noche. Los recordatorios, el «último día» y las anulaciones salen en la pasada de las 9:00 (van por días
  // y cada aviso se anota una sola vez); la de las 21:00 solo recoge los pagos nuevos.
  [9, 21].forEach((h) => ScriptApp.newTrigger('revisarPagos').timeBased().everyDays(1).atHour(h).nearMinute(0).inTimezone('Europe/Madrid').create());
  return 'Activadores revisarPagos instalados (cada día ~9:00 y ~21:00 Madrid)';
}

function asegurarColumnas_(sh) {
  let header = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map((h) => String(h).normalize('NFC'));
  COLS_PAGO.forEach((c) => {
    if (header.indexOf(c) < 0) { sh.getRange(1, header.length + 1).setValue(c); header.push(c); }
  });
  return header;
}

function hojaSeguimiento_() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sh = ss.getSheetByName('Seguimiento pagos');
  if (!sh) {
    sh = ss.insertSheet('Seguimiento pagos');
    sh.appendRow(['Fecha', 'ID', 'Nombre', 'Email', 'Salida', 'Evento', 'Detalle']);
    sh.setFrozenRows(1);
  }
  return sh;
}
function registrarPago_(r, evento, detalle) {
  hojaSeguimiento_().appendRow([new Date(), r.id, r.nombre + ' ' + r.apellidos, r.email, r.salida, evento, detalle || '']);
}

/** Lee las reservas con lo necesario (sin documento, salud ni emergencia). */
function leerReservas_() {
  const sh = SpreadsheetApp.openById(SHEET_ID).getSheetByName('Viajeros');
  const header = asegurarColumnas_(sh);
  const n = sh.getLastRow() - 1;
  if (n < 1) return { sh: sh, header: header, filas: [] };
  const v = sh.getRange(2, 1, n, header.length).getValues();
  const col = (name) => header.indexOf(name);
  const filas = [];
  v.forEach((row, i) => {
    if (!row[col('ID')]) return;
    filas.push({
      fila: i + 2, id: String(row[col('ID')]), fecha: row[col('Fecha reserva')], estado: String(row[col('Estado')] || ''),
      salida: String(row[col('Salida')] || ''), fechas: String(row[col('Fechas')] || ''), habitacion: String(row[col('Habitación')] || ''),
      acompanante: String(row[col('Acompañante')] || ''), nombre: String(row[col('Nombre')] || ''), apellidos: String(row[col('Apellidos')] || ''),
      email: String(row[col('Email')] || '').trim(), telefono: String(row[col('Teléfono')] || ''), precio: num_(row[col('Precio')]), pagado: num_(row[col('Pago reserva €')]),
      fechaPago: row[col('Fecha pago reserva')], metodo: String(row[col('Método de pago')] || ''),
      plazo: row[col('Plazo pago')], avisos: String(row[col('Avisos pago')] || ''), resultado: String(row[col('Resultado reserva')] || ''),
    });
  });
  return { sh: sh, header: header, filas: filas };
}

function escribir_(ctx, r, campos) {
  Object.keys(campos).forEach((k) => {
    const c = ctx.header.indexOf(k);
    if (c >= 0) ctx.sh.getRange(r.fila, c + 1).setValue(campos[k]);
  });
}
function anotarAviso_(ctx, r, token) {
  r.avisos = (r.avisos ? r.avisos + ' · ' : '') + token + ' ' + dm_(new Date());
  escribir_(ctx, r, { 'Avisos pago': r.avisos });
}
const tiene_ = (r, token) => new RegExp('(^|· )' + token + ' ').test(r.avisos);

/** Parejas de habitación compartida: misma salida y cada uno es el acompañante del otro. */
function companero_(filas, r) {
  if (!/compartida/i.test(r.habitacion) || !r.acompanante) return null;
  return filas.find((x) => x !== r && x.salida === r.salida && (x.nombre + ' ' + x.apellidos).trim() === r.acompanante.trim() &&
    (r.nombre + ' ' + r.apellidos).trim() === x.acompanante.trim()) || null;
}

// ---------- proceso diario ----------

function revisarPagos(opciones) {
  const prueba = opciones && opciones.prueba;
  const cfg = config_();
  const ctx = leerReservas_();
  const salidas = salidas_();
  const log = [];
  const hoy = hoy_();
  ctx.filas.forEach((r) => {
    try {
      if (r.estado === 'Cancelada' || /^anulada/i.test(r.resultado)) return;
      const sal = salidas.find((s) => s.codigo === r.salida);
      if (!sal) return;
      // 0) Oriol marcó «Reserva pagada» a mano sin importe → se rellena el pago (100 €, hoy, Revolut)
      if (r.estado === 'Reserva pagada' && !(r.pagado > 0)) {
        const campos = { 'Pago reserva €': RESERVA_EUR };
        if (!r.fechaPago) campos['Fecha pago reserva'] = Utilities.formatDate(new Date(), 'Europe/Madrid', 'dd/MM/yyyy');
        if (!r.metodo) campos['Método de pago'] = METODO_DEFECTO;
        escribir_(ctx, r, campos); r.pagado = RESERVA_EUR;
        registrarPago_(r, 'Pago apuntado desde el Estado', RESERVA_EUR + ' € · ' + (r.metodo || METODO_DEFECTO));
      }
      // 1) pagado → confirmar y parar
      if (r.pagado > 0) {
        if (!/^pagada/i.test(r.resultado)) {
          const campos = { 'Resultado reserva': 'Pagada ' + dm_(new Date()) };
          if (r.estado === 'Pre-reserva') campos['Estado'] = 'Reserva pagada';
          escribir_(ctx, r, campos); r.resultado = campos['Resultado reserva'];
          if (!tiene_(r, 'pago recibido')) { enviarPago_(cfg, r, sal, 'recibido'); anotarAviso_(ctx, r, 'pago recibido'); }
          registrarPago_(r, 'Pagada', r.pagado + ' €'); log.push(r.id + ' pagada');
          marcarComprado_(r);
        }
        return;
      }
      if (r.estado !== 'Pre-reserva' || /pausad/i.test(r.resultado)) return;
      if (!(r.plazo instanceof Date)) {                        // reservas anteriores sin plazo: se fija ahora
        r.plazo = plazoPago_(r.fecha instanceof Date ? r.fecha : new Date());
        escribir_(ctx, r, { 'Plazo pago': r.plazo });
      }
      const plazo = dia_(r.plazo);
      const diasAntes = Math.round((plazo - hoy) / 86400000);
      const comp = companero_(ctx.filas, r);
      // 2) día 8 en adelante → anular (solo si el «último día» salió hace al menos 20 h)
      if (diasAntes < 0) {
        if (!tiene_(r, 'último día')) { enviarPago_(cfg, r, sal, 'ultimo'); anotarAviso_(ctx, r, 'último día'); registrarPago_(r, 'Último día (tarde)', ''); return; }
        if (comp && comp.pagado > 0) {
          if (!tiene_(r, 'decide Oriol')) {
            avisoInterno_(cfg, '⚠️ ' + r.nombre + ' ' + r.apellidos + ' (' + r.id + '): su compañero/a de habitación ha pagado y él/ella no',
              r.nombre + ' ' + r.apellidos + ' (' + r.id + ', ' + r.salida + ') no ha pagado la reserva y ' + comp.nombre + ' (' + comp.id + ') sí.\n' +
              'No anulo nada automáticamente: decide tú (anular solo a ' + r.nombre + ' y pasar a ' + comp.nombre + ' a individual, dar más tiempo con «Pausado», etc.).');
            anotarAviso_(ctx, r, 'decide Oriol'); registrarPago_(r, 'Compañero pagado, decide Oriol', comp.id);
          }
          return;
        }
        enviarPago_(cfg, r, sal, 'anulada'); anotarAviso_(ctx, r, 'anulada');
        escribir_(ctx, r, { 'Estado': 'Cancelada', 'Resultado reserva': 'Anulada por impago ' + dm_(new Date()) });
        registrarPago_(r, 'Anulada por impago', 'plazo ' + dm_(r.plazo)); log.push(r.id + ' anulada');
        avisoInterno_(cfg, 'Reserva anulada por impago · ' + r.nombre + ' ' + r.apellidos + ' (' + r.id + ')', r.nombre + ' ' + r.apellidos + ' · ' + r.salida + ' (' + r.fechas + '). La plaza ya está libre en la web.');
        return;
      }
      // 3) día 7 → último día + aviso interno
      if (diasAntes === 0 && !tiene_(r, 'último día')) {
        enviarPago_(cfg, r, sal, 'ultimo'); anotarAviso_(ctx, r, 'último día'); registrarPago_(r, 'Último día', '');
        avisoInterno_(cfg, '⏰ Mañana se anula la reserva de ' + r.nombre + ' ' + r.apellidos + ' (' + r.id + ') si no apuntas el pago',
          r.nombre + ' ' + r.apellidos + ' (' + r.salida + ', ' + r.fechas + ') no tiene el pago de la reserva apuntado.\n' +
          'Si ya ha pagado, pon el importe en «Pago reserva €». Si quieres darle más tiempo, escribe «Pausado» en «Resultado reserva».\n' +
          'Si no haces nada, mañana a las 9:00 se le envía el email de anulación y la plaza se libera.');
        log.push(r.id + ' último día'); return;
      }
      // 4) día 3 → recordatorio
      if (diasAntes > 0 && diasAntes <= PLAZO_DIAS - DIA_RECORDATORIO && !tiene_(r, 'recordatorio')) {
        enviarPago_(cfg, r, sal, 'recordatorio'); anotarAviso_(ctx, r, 'recordatorio'); registrarPago_(r, 'Recordatorio', 'plazo ' + dm_(r.plazo));
        log.push(r.id + ' recordatorio');
      }
    } catch (err) {
      console.error('Pagos ' + r.id + ': ' + err);
      try { avisoInterno_(cfg, '⚠️ Error en el seguimiento de pagos (' + r.id + ')', String(err && err.stack ? err.stack : err)); } catch (e) {}
    }
  });
  console.log('revisarPagos: ' + (log.join(', ') || 'nada que hacer'));
  return log;
}

/** Aviso puntual a una reserva antigua que no supo del plazo (Sara): fija el plazo desde hoy y envía el aviso. */
function avisoPlazo_(id) {
  const cfg = config_(); const ctx = leerReservas_();
  const r = ctx.filas.find((x) => x.id === id);
  if (!r) return { ok: false, error: 'no existe ' + id };
  if (r.pagado > 0 || r.estado !== 'Pre-reserva') return { ok: false, error: 'ya pagada o no está en Pre-reserva' };
  if (tiene_(r, 'aviso plazo')) return { ok: false, error: 'el aviso ya se envió' };
  const sal = salidas_().find((s) => s.codigo === r.salida);
  r.plazo = plazoPago_(new Date());
  escribir_(ctx, r, { 'Plazo pago': r.plazo });
  enviarPago_(cfg, r, sal, 'aviso'); anotarAviso_(ctx, r, 'aviso plazo'); registrarPago_(r, 'Aviso de plazo', 'plazo ' + dm_(r.plazo));
  return { ok: true, plazo: fechaLargaDia_(r.plazo) };
}

// ---------- emails ----------

function textosPago_(r, sal, tipo) {
  const destino = sal.destino || 'Bali';
  const viaje = destino + ' del ' + r.fechas.replace(' – ', ' al ');
  const plazo = r.plazo ? fechaLargaDia_(r.plazo) : '';
  const disculpa = 'Si ya has hecho el pago, disculpa las molestias y avísanos por WhatsApp al ' + WA_TEXTO + ' para que lo comprobemos.';
  const ayuda = 'Si te da cualquier problema hacer el pago (la transferencia, Revolut, un dato del banco…) o necesitas algo más de tiempo, escríbenos y lo vemos juntos, sin ningún problema.';
  const quien = (r.nombre + ' ' + (r.apellidos || '')).trim(); // en el asunto, para identificar la copia de un vistazo
  const T = {
    aviso: { asunto: quien + ', tu plaza para ' + destino + ' te está esperando (' + r.id + ')', titulo: 'Tu plaza te está esperando',
      parrafos: ['Te escribimos por tu reserva para el viaje a ' + viaje + ' (' + r.id + '). ¡Qué ganas de tenerte en el grupo! Para dejar tu plaza confirmada solo falta el pago de la reserva, de 100 €.',
                 'Para poder organizar bien las plazas, te la guardamos hasta el <b>' + plazo + '</b>. Si para entonces no nos ha llegado, la plaza volvería a quedar libre para otra persona.',
                 ayuda],
      pago: true, cierre: [disculpa] },
    recordatorio: { asunto: quien + ', tu plaza para ' + destino + ' sigue reservada (' + r.id + ')', titulo: '¿Te echamos una mano con el pago?',
      parrafos: ['Solo un recordatorio por si se te había pasado: tu plaza para el viaje a ' + viaje + ' sigue reservada a tu nombre y te la guardamos hasta el <b>' + plazo + '</b>. Para confirmarla falta el pago de la reserva, de 100 €.',
                 ayuda],
      pago: true, cierre: [disculpa] },
    ultimo: { asunto: quien + ', último día para confirmar tu plaza (' + r.id + ')', titulo: 'Te guardamos la plaza hasta hoy',
      parrafos: ['Hoy es el último día que podemos guardarte la plaza para el viaje a ' + viaje + '. Para confirmarla solo falta el pago de la reserva, de 100 €. Si no nos llega, a partir de mañana la plaza volverá a quedar libre para otra persona.',
                 'Si te ha surgido cualquier cosa o necesitas un par de días más, escríbenos por WhatsApp y lo hablamos, de verdad que no hay problema.'],
      pago: true, cierre: [disculpa] },
    anulada: { asunto: quien + ', sobre tu reserva ' + r.id + ' para ' + destino, titulo: 'Tu plaza ha quedado libre',
      parrafos: ['Como no nos ha llegado el pago de la reserva, hemos tenido que liberar tu plaza del viaje a ' + viaje + ' (reserva ' + r.id + ').',
                 'Si sigues con ganas de venir, nos encantará tenerte: puedes volver a reservar cuando quieras en <a href="https://padeltravellers.com/reservar/" style="color:' + C_.verde + ';font-weight:bold">padeltravellers.com/reservar</a>, mientras queden plazas, o escribirnos y te ayudamos a encontrar la salida que mejor te encaje.'],
      pago: false, cierre: ['Si ha sido un error o ya habías hecho el pago, disculpa las molestias y avísanos por WhatsApp al ' + WA_TEXTO + ' y lo arreglamos enseguida.'] },
    recibido: { asunto: 'Pago recibido · ' + quien + ' · Tu plaza está confirmada (' + r.id + ')', titulo: '¡Pago recibido, ' + r.nombre + '!',
      parrafos: ['Hemos recibido el pago de la reserva de tu viaje a ' + viaje + ' (' + r.id + '). Tu plaza está confirmada y ya formas parte del grupo.',
                 'Te avisaremos en cuanto el grupo llegue a 8 viajeros. A partir de ese momento ya puedes comprar tus vuelos.'],
      pago: false, cierre: ['Cualquier duda, escríbenos por WhatsApp al ' + WA_TEXTO + ' o responde a este email.'] },
  };
  return T[tipo];
}

function htmlPago_(cfg, r, sal, t) {
  const logo = cfg.logo_email || 'https://padeltravellers.com/logos/logo-white.png';
  const m = datosEmail_(cfg, { id: r.id, nombre: r.nombre, precio: r.precio, salida: sal });
  const p = (x) => '<p style="margin:12px 0 0;font-size:15px;line-height:1.6">' + x + '</p>';
  return '' +
    '<div style="background:' + C_.crema + ';padding:28px 12px;font-family:Helvetica,Arial,sans-serif;color:' + C_.tinta + '">' +
    '<div style="max-width:580px;margin:0 auto;background:#ffffff;border-radius:22px;overflow:hidden">' +
    '<div style="background:' + C_.verde + ';padding:30px 28px 26px;text-align:center">' +
    '<img src="' + esc_(logo) + '" alt="Padel Travellers" width="190" style="display:block;margin:0 auto;width:190px;max-width:70%;height:auto;border:0">' +
    '<div style="margin-top:18px;font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:#FEFAE0;opacity:.75">' + esc_(m.viaje) + ' · ' + esc_(sal.etiqueta) + '</div>' +
    '</div>' +
    '<div style="padding:30px 28px 8px">' +
    '<div style="font-size:24px;line-height:1.25;font-weight:bold;color:' + C_.verde + '">' + esc_(t.titulo) + '</div>' +
    p('Hola ' + esc_(r.nombre) + ',') + t.parrafos.map(p).join('') +
    (t.pago ? '<div style="font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:' + C_.arcilla + ';font-weight:bold;margin:26px 0 10px">Cómo pagar</div>' + bloquePago_(cfg, m) : '') +
    t.cierre.map(p).join('') +
    '<div style="text-align:center;margin:26px 0 6px">' +
    '<a href="' + WA_LINK + '" style="display:inline-block;background:' + C_.verde + ';color:#ffffff;text-decoration:none;font-weight:bold;font-size:14px;padding:13px 26px;border-radius:999px">Escríbenos por WhatsApp</a></div>' +
    '<p style="margin:24px 0 0;font-size:15px;line-height:1.5">Un abrazo,<br><b style="color:' + C_.verde + '">Equipo Padel Travellers</b></p>' +
    '</div>' +
    '<div style="padding:20px 28px 24px;margin-top:22px;border-top:1px solid ' + C_.linea + ';font-size:11px;line-height:1.6;color:' + C_.gris + '">' +
    'Padel Travellers · Padel World Experience LLC · <a href="https://padeltravellers.com" style="color:' + C_.gris + '">padeltravellers.com</a></div>' +
    '</div></div>';
}

function enviarPago_(cfg, r, sal, tipo, destino) {
  const t = textosPago_(r, sal, tipo);
  const html = htmlPago_(cfg, r, sal, t);
  const texto = ('Hola ' + r.nombre + ',\n\n' + t.parrafos.concat(t.cierre).join('\n\n') + '\n\nEquipo Padel Travellers').replace(/<[^>]+>/g, '');
  const para = destino || r.email;
  const opts = { htmlBody: html, name: 'Padel Travellers', replyTo: cfg.remitente || undefined, bcc: destino ? undefined : (cfg.copia_a || undefined) };
  const asunto = (destino ? '[PRUEBA] ' : '') + t.asunto;
  try { GmailApp.sendEmail(para, asunto, texto, Object.assign({ from: cfg.remitente }, opts)); }
  catch (err) { console.warn('Alias no disponible, envío desde la cuenta principal: ' + err); GmailApp.sendEmail(para, asunto, texto, opts); }
}

function avisoInterno_(cfg, asunto, cuerpo) {
  MailApp.sendEmail(cfg.copia_a || Session.getEffectiveUser().getEmail(), asunto,
    cuerpo + '\n\nHoja: https://docs.google.com/spreadsheets/d/' + SHEET_ID + ' (pestañas Viajeros y Seguimiento pagos)');
}

/** Pruebas: envía los 5 emails con los datos de una reserva real, pero SOLO a copia_a (Oriol). No toca la hoja. */
function pruebaPagos_(id, tipo) {
  const cfg = config_(); const ctx = leerReservas_();
  const r = Object.assign({}, ctx.filas.find((x) => x.id === id) || ctx.filas[0]);
  const sal = salidas_().find((s) => s.codigo === r.salida);
  r.plazo = plazoPago_(new Date());
  const destino = cfg.copia_a || Session.getEffectiveUser().getEmail();
  (tipo ? [tipo] : ['aviso', 'recordatorio', 'ultimo', 'anulada', 'recibido']).forEach((t) => enviarPago_(cfg, r, sal, t, destino));
  return { ok: true, enviados_a: destino, reserva: r.id };
}

// ---------- reserva pagada → CRM y bot (Oriol 1-dic-2026: «pongo el importe y que se marque en CRM, bot y todos lados») ----------

const BOT_PAID_URL = 'https://bot.padeltravellers.com/reservas/paid';
const digitos9_ = (t) => String(t || '').replace(/\D/g, '').slice(-9);

/** CRM (PT Sin vuelos): «Estado 2027» = «Comprado» en las filas con el mismo teléfono o email. Bot: status sold + nota para Marta. */
function marcarComprado_(r) {
  const res = { crm: 0, bot: null };
  try {
    const sh = SpreadsheetApp.openById(CRM_ID).getSheetByName(CRM_TAB);
    const header = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map((h) => String(h).trim());
    const cEstado = header.indexOf('Estado 2027') + 1;
    const n = sh.getLastRow() - 1;
    if (cEstado && n > 0) {
      const tel = digitos9_(r.telefono), mail = r.email.toLowerCase();
      const v = sh.getRange(2, 1, n, Math.max(cEstado, CRM_COL_MAIL)).getValues();
      v.forEach((row, i) => {
        const t = digitos9_(row[CRM_COL_MAIL - 2]), m = String(row[CRM_COL_MAIL - 1] || '').trim().toLowerCase();
        if ((tel.length === 9 && t === tel) || (mail && m === mail)) {
          if (String(row[cEstado - 1]).trim() !== 'Comprado') sh.getRange(i + 2, cEstado).setValue('Comprado');
          res.crm++;
        }
      });
    }
    // Oriol 6-dic-2026 (Roger PT27-007, acompañante de Ana): quien reserva sin haber pasado por un anuncio (sobre todo
    // el acompañante en las reservas de 2 personas) no está en el CRM → se añade como «Comprado» para que entre en la
    // audiencia de clientes de Meta (semilla del LAL) y se excluya de la prospección (sync nocturno del bot).
    if (cEstado && res.crm === 0 && (digitos9_(r.telefono).length === 9 || r.email)) {
      const fila = header.map(() => '');
      const pon = (h, v) => { const c = header.indexOf(h); if (c >= 0) fila[c] = v; };
      pon('Hora', Utilities.formatDate(new Date(), 'Europe/Madrid', 'yyyy-MM-dd HH:mm:ss'));
      pon('Nombre Anuncio', '—');
      pon('Nombre Campaña', 'Reserva web');
      pon('Nombre Formulario', 'Reserva ' + r.id + (r.acompanante ? ' (acompañante)' : ''));
      pon('Nombre', (r.nombre + ' ' + r.apellidos).trim());
      pon(header.find((h) => /^telefono/i.test(h)) || 'Telefono', r.telefono.replace(/\s+/g, ''));
      pon('Mail', r.email);
      pon('Notas', 'Reserva ' + r.id + ' · ' + r.salida + (r.fechas ? ' (' + r.fechas + ')' : '') + ' · pagada' +
        (r.acompanante ? ' · habitación compartida con ' + r.acompanante : ''));
      pon('Estado 2027', 'Comprado');
      sh.appendRow(fila);
      res.crm = 'añadido';
    }
  } catch (err) { console.error('CRM comprado ' + r.id + ': ' + err); }
  try {
    const resp = UrlFetchApp.fetch(BOT_PAID_URL, {
      method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      headers: { 'x-reservas-secret': RESERVAS_SECRET },
      payload: JSON.stringify({ phone: r.telefono, email: r.email, booking_id: r.id, amount: r.pagado, salida: r.salida, fechas: r.fechas, habitacion: r.habitacion }),
    });
    res.bot = resp.getResponseCode() === 200 ? JSON.parse(resp.getContentText()) : 'HTTP ' + resp.getResponseCode();
  } catch (err) { res.bot = 'error ' + err; }
  registrarPago_(r, 'CRM y bot', 'CRM filas: ' + res.crm + ' · bot: ' + (res.bot && res.bot.found ? 'conv ' + res.bot.conv_id : JSON.stringify(res.bot)));
  return res;
}

/** Ejecutar UNA vez desde el editor (botón ▶) para autorizar las llamadas al bot (permiso «conectar a un servicio externo»). */
function autorizarBot() {
  return UrlFetchApp.fetch('https://bot.padeltravellers.com/health', { muteHttpExceptions: true }).getResponseCode();
}
