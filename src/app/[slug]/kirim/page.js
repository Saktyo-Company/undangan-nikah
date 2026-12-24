import { notFound } from "next/navigation";
import { clients } from "../../../data/clients";
import KirimClient from "../../../components/KirimClient";

export function generateStaticParams() {
  return Object.keys(clients).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const client = clients[slug];

  if (!client) {
    return { title: "Halaman Tidak Ditemukan" };
  }

  const coupleName = `${client.namaPanggilanPria} & ${client.namaPanggilanWanita}`;

  return {
    title: `Kirim Undangan — ${coupleName}`,
    description: `Generator link & pesan WhatsApp khusus untuk pernikahan ${coupleName}.`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function ClientKirimPage({ params }) {
  const { slug } = await params;
  const client = clients[slug];

  if (!client) {
    notFound();
  }

  return <KirimClient client={client} />;
}