import Link from "next/link";
import LegalLayout from "@/components/LegalLayout";
import { condicionesHtml } from "@/data/condiciones";
import { legalCompany } from "@/data/legal";

export const metadata = {
  alternates: { canonical: "/condiciones-de-contratacion/" },
  title: "Condiciones de contratación",
  description: "Condiciones que aceptas al reservar tu plaza en el viaje de Padel Travellers a Bali.",
};

export default function CondicionesPage() {
  return (
    <LegalLayout kicker="Legal" title="Condiciones de contratación">
      <p>
        Estas son las condiciones del viaje a <strong>Bali</strong>. Las del viaje por Java, Lombok y Gili Trawangan están en{" "}
        <Link href="/condiciones-de-contratacion/indonesia/">condiciones de Pádel e Indonesia</Link>{" "}
        y las del viaje por Bohol, Moalboal y Siargao, en{" "}
        <Link href="/condiciones-de-contratacion/filipinas/">condiciones de Pádel y Filipinas</Link>.
      </p>
      <p>
        Son las que aceptas al reservar tu plaza. El servicio lo presta{" "}
        <strong>{legalCompany.name}</strong> ({legalCompany.brand}), EIN {legalCompany.ein}, {legalCompany.address}. Tus datos,
        la salida elegida y el desglose del precio figuran en el Anexo I que recibes por email al reservar.
      </p>
      <div dangerouslySetInnerHTML={{ __html: condicionesHtml }} />
    </LegalLayout>
  );
}
