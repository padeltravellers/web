import Link from "next/link";
import LegalLayout from "@/components/LegalLayout";
import { condicionesIndonesiaHtml } from "@/data/condiciones";
import { legalCompany } from "@/data/legal";

export const metadata = {
  alternates: { canonical: "/condiciones-de-contratacion/indonesia/" },
  title: "Condiciones de contratación · Pádel e Indonesia",
  description: "Condiciones que aceptas al reservar tu plaza en el viaje Pádel e Indonesia de Padel Travellers.",
};

export default function CondicionesPage() {
  return (
    <LegalLayout kicker="Legal" title="Condiciones de contratación">
      <p>
        Estas son las condiciones del viaje <strong>Pádel e Indonesia</strong> (Java, Lombok y Gili Trawangan). Las de los otros viajes están en{" "}
        <Link href="/condiciones-de-contratacion/">condiciones de Bali</Link> y{" "}
        <Link href="/condiciones-de-contratacion/filipinas/">condiciones de Pádel y Filipinas</Link>.
      </p>
      <p>
        Son las que aceptas al reservar tu plaza. El servicio lo presta{" "}
        <strong>{legalCompany.name}</strong> ({legalCompany.brand}), EIN {legalCompany.ein}, {legalCompany.address}. Tus datos,
        la salida elegida y el desglose del precio figuran en el Anexo I que recibes por email al reservar.
      </p>
      <div dangerouslySetInnerHTML={{ __html: condicionesIndonesiaHtml }} />
    </LegalLayout>
  );
}
