import type { Metadata } from "next";
import { Jost, Inter, Petit_Formal_Script } from "next/font/google";
import CookieConsent from "@/components/CookieConsent";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import "./globals.css";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});
const petit = Petit_Formal_Script({
  variable: "--font-petit",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const SITE_URL = "https://padeltravellers.com";
const SITE_OG = `${SITE_URL}/og/home.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Padel Travellers — Viajes en grupo de pádel y aventura",
    template: "%s · Padel Travellers",
  },
  description:
    "Viajes en grupo que combinan pádel y aventura. Destinos cuidados, alojamiento privado con desayuno, coordinador local balinés. Bali abierto 2027, Indonesia y Filipinas (4–17 julio) con programa publicado.",
  keywords: [
    "viajes pádel",
    "padel bali",
    "viajes en grupo pádel",
    "viaje padel bali",
    "vacaciones pádel",
    "padel travellers",
    "viajes deportivos",
    "padel viaje",
    "bali padel",
    "retiros pádel",
    "padel y aventura",
  ],
  authors: [{ name: "Padel Travellers" }],
  creator: "Padel Travellers",
  publisher: "Padel Travellers",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: SITE_URL,
    siteName: "Padel Travellers",
    title: "Padel Travellers — Viajes en grupo de pádel y aventura",
    description:
      "Viajes premium en grupo que combinan pádel y aventura. Bali, Indonesia y Filipinas 2027. Alojamiento privado, coordinador local balinés de principio a fin.",
    images: [{ url: SITE_OG, width: 1200, height: 630, alt: "Grupo Padel Travellers en la cancha · Bali" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Padel Travellers — Viajes en grupo de pádel y aventura",
    description: "Pádel, cultura y aventura. Bali, Indonesia y Filipinas 2027.",
    images: [SITE_OG],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: "Padel Travellers",
  url: SITE_URL,
  logo: `${SITE_URL}/logos/monogram.png`,
  image: SITE_OG,
  description:
    "Viajes en grupo que combinan pádel y aventura. Bali, Indonesia y Filipinas 2027. Alojamiento privado, coordinador local balinés.",
  telephone: "+34 614 47 60 68",
  email: "info@padeltravellers.com",
  address: { "@type": "PostalAddress", addressCountry: "ES" },
  areaServed: ["ES", "AD", "ID", "PH"],
  sameAs: [
    "https://instagram.com/padeltravellers",
    "https://maps.app.goo.gl/VKFUsVDmY8sWB2DU7",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "5",
    bestRating: "5",
  },
};

// Schema Product → permite rich snippet en Google con precio destacado
const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Viaje Padel y Bali 2027",
  description:
    "14 días en Bali combinando pádel en Bali Padel Academy con cultura, surf y aventura. Alojamiento privado con desayuno, coordinador local balinés, 8 salidas en 2027.",
  image: SITE_OG,
  brand: { "@type": "Brand", name: "Padel Travellers" },
  offers: {
    "@type": "Offer",
    price: "1490",
    priceCurrency: "EUR",
    availability: "https://schema.org/InStock",
    url: `${SITE_URL}/bali/`,
    validFrom: "2027-01-01",
    priceValidUntil: "2027-06-20",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "5",
    bestRating: "5",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${jost.variable} ${inter.variable} ${petit.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />
        {/* Google Analytics 4 + Meta Pixel con consentimiento (2026-11-19). Sin aceptar cookies:
            GA en Consent Mode (sin cookies) y el píxel de Meta ni se carga. Ver src/lib/track.ts */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-TLNXCY4BM8" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                var c = null; try { c = localStorage.getItem('pt_consent'); } catch (e) {}
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                window.gtag = gtag;
                function state(v){ var g = v === 'granted' ? 'granted' : 'denied';
                  return { ad_storage: g, ad_user_data: g, ad_personalization: g, analytics_storage: g }; }
                gtag('consent', 'default', state(c));
                gtag('js', new Date());
                gtag('config', 'G-TLNXCY4BM8');
                window.ptLoadPixel = function(){
                  if (window.fbq) { window.fbq('consent', 'grant'); return; }
                  !function(f,b,e,v,n,t,s)
                  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                  n.queue=[];t=b.createElement(e);t.async=!0;
                  t.src=v;s=b.getElementsByTagName(e)[0];
                  s.parentNode.insertBefore(t,s)}(window, document,'script',
                  'https://connect.facebook.net/en_US/fbevents.js');
                  fbq('init', '1251864486670086');
                  fbq('track', 'PageView');
                };
                window.ptConsent = function(v){
                  try { localStorage.setItem('pt_consent', v); } catch (e) {}
                  gtag('consent', 'update', state(v));
                  if (v === 'granted') window.ptLoadPixel();
                  else if (window.fbq) window.fbq('consent', 'revoke');
                  try { window.dispatchEvent(new Event('pt-consent-' + v)); } catch (e) {}
                };
                if (c === 'granted') window.ptLoadPixel();
              })();
            `,
          }}
        />
        {/* Auto-tracking — clicks, scroll depth, WhatsApp, outbound */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                if (typeof window === 'undefined') return;
                var origin = window.location.hostname;

                function track(eventName, params) {
                  try {
                    if (typeof window.gtag === 'function') {
                      window.gtag('event', eventName, params || {});
                    }
                  } catch (e) {}
                }

                // === Click tracking ===
                document.addEventListener('click', function(e) {
                  var el = e.target;
                  while (el && el !== document) {
                    var tag = el.tagName;
                    if (tag === 'A' || tag === 'BUTTON') break;
                    el = el.parentNode;
                  }
                  if (!el || el === document) return;

                  var text = (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 80);
                  var href = el.getAttribute('href') || '';
                  var section = '';
                  var ancestor = el.closest('section');
                  if (ancestor && ancestor.id) section = ancestor.id;

                  // WhatsApp
                  if (href.indexOf('wa.me') !== -1 || href.indexOf('whatsapp') !== -1) {
                    try {
                      if (localStorage.getItem('pt_consent') === 'granted' && typeof window.fbq === 'function') {
                        window.fbq('track', 'Contact', { content_name: section || window.location.pathname });
                      }
                    } catch (e) {}
                    track('whatsapp_click', {
                      link_text: text,
                      link_url: href,
                      page_path: window.location.pathname,
                      section: section
                    });
                    return;
                  }

                  // Email
                  if (href.indexOf('mailto:') === 0) {
                    track('email_click', {
                      link_text: text,
                      page_path: window.location.pathname
                    });
                    return;
                  }

                  // Phone
                  if (href.indexOf('tel:') === 0) {
                    track('phone_click', {
                      link_text: text,
                      page_path: window.location.pathname
                    });
                    return;
                  }

                  // Outbound link
                  if (href.indexOf('http') === 0 && href.indexOf(origin) === -1) {
                    track('outbound_click', {
                      link_text: text,
                      link_url: href,
                      page_path: window.location.pathname
                    });
                    return;
                  }

                  // Internal CTA (a or button)
                  if (text) {
                    track('cta_click', {
                      link_text: text,
                      link_url: href,
                      element: el.tagName.toLowerCase(),
                      page_path: window.location.pathname,
                      section: section
                    });
                  }
                }, { passive: true, capture: true });

                // === Scroll depth ===
                var depths = [25, 50, 75, 100];
                var fired = {};
                function checkScroll() {
                  var docH = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) - window.innerHeight;
                  if (docH <= 0) return;
                  var pct = Math.round((window.scrollY / docH) * 100);
                  depths.forEach(function(d) {
                    if (pct >= d && !fired[d]) {
                      fired[d] = true;
                      track('scroll_depth', { percent: d, page_path: window.location.pathname });
                    }
                  });
                }
                window.addEventListener('scroll', function() {
                  if (window._scrollT) return;
                  window._scrollT = setTimeout(function() { window._scrollT = null; checkScroll(); }, 400);
                }, { passive: true });

                // === Form interactions ===
                document.addEventListener('focusin', function(e) {
                  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) {
                    var name = e.target.getAttribute('name') || 'unknown';
                    if (!window._formStarted) {
                      window._formStarted = true;
                      track('form_start', { field: name, page_path: window.location.pathname });
                    }
                  }
                }, { passive: true });
              })();
            `,
          }}
        />
        {/* Cloudflare Web Analytics — privacy-first, sin cookies */}
        <script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "b7a423fbe46f4e85886ea64e60622727"}'
        />
        {/* Medición de visitas propia (Oryx, 2026-12-03): sin cookies ni datos personales, cuenta también a quien
            rechaza las cookies. Script y datos en el worker oryx-website (src/analytics.js, OA_CROSS_SITES). */}
        <script defer src="https://oryxtechnologysolutions.com/_a/oa.js?x=1&v=2" />
      </head>
      <body className="min-h-full flex flex-col bg-white text-pt-ink">
        {children}
        <FloatingWhatsApp />
        <CookieConsent />
      </body>
    </html>
  );
}
