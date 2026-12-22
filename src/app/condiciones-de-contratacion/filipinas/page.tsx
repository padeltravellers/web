import Link from "next/link";
import LegalLayout from "@/components/LegalLayout";
import { condicionesFilipinasHtml } from "@/data/condiciones";
import { legalCompany } from "@/data/legal";

export const metadata = {
  alternates: { canonical: "/condiciones-de-contratacion/filipinas/" },
  title: "Condiciones de contratación · Pádel y Filipinas",
  description: "Condiciones que aceptas al reservar tu plaza en el viaje Pádel y Filipinas de Padel Travellers.",
};

export default function CondicionesPage() {
  return (
    <LegalLayout kicker="Legal" title="Condiciones de contratación">
      <p>
        Estas son las condiciones del viaje <strong>Pádel y Filipinas</strong> (Manila, Bohol, Moalboal y Siargao). Las de los otros viajes están en{" "}
        <Link href="/condiciones-de-contratacion/">condiciones de Bali</Link> y{" "}
        <Link href="/condiciones-de-contratacion/indonesia/">condiciones de Pádel e Indonesia</Link>.
      </p>
      <p>
        Son las que aceptas al reservar tu plaza. El servicio lo presta{" "}
        <strong>{legalCompany.name}</strong> ({legalCompany.brand}), EIN {legalCompany.ein}, {legalCompany.address}. Tus datos,
        la salida elegida y el desglose del precio figuran en el Anexo I que recibes por email al reservar.
      </p>
      <div dangerouslySetInnerHTML={{ __html: condicionesFilipinasHtml }} />
    </LegalLayout>
  );
}
