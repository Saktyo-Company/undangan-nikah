import { notFound } from "next/navigation";
import { clients } from "../../data/clients";
import WeddingInvitation from "../../components/WeddingInvitation";
import EditorialTemplate from "../../components/templates/EditorialTemplate";
import BotanicalTemplate from "../../components/templates/BotanicalTemplate";

export function generateStaticParams() {
  return Object.keys(clients).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const client = clients[slug];

  if (!client) {
    return {
      title: "Undangan Tidak Ditemukan",
    };
  }

  const coupleTitle = `${client.namaPanggilanPria} & ${client.namaPanggilanWanita}`;

  return {
    title: `Undangan Pernikahan — ${coupleTitle}`,
    description: `Tanpa mengurangi rasa hormat, kami mengundang Anda untuk hadir di hari bahagia ${coupleTitle}.`,
    openGraph: {
      title: `The Wedding of ${coupleTitle}`,
      description: `${client.tanggalTampil} • Klik tautan untuk membuka undangan dan konfirmasi kehadiran.`,
      url: `https://undangan-nikah-gold-one.vercel.app/${client.slug}`,
      siteName: `Undangan Pernikahan ${coupleTitle}`,
      images: [
        {
          url: client.ogImage,
          width: 1200,
          height: 630,
          alt: `Undangan Pernikahan ${coupleTitle}`,
        },
      ],
      locale: "id_ID",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `The Wedding of ${coupleTitle}`,
      description: `${client.tanggalTampil} • Klik tautan untuk membuka undangan.`,
      images: [client.ogImage],
    },
  };
}

export default async function ClientInvitationPage({ params }) {
  const { slug } = await params;
  const client = clients[slug];

  if (!client) {
    notFound();
  }

  if (client.tema === "minimalis-monokrom") {
    return <EditorialTemplate client={client} />;
  }

  if (client.tema === "sage-elegan") {
    return <BotanicalTemplate client={client} />;
  }

  return <WeddingInvitation client={client} />;
}