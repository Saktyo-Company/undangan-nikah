import Link from "next/link";
import { clients } from "../data/clients";
import "./home.css";

export default function HomePage() {
  const clientList = Object.values(clients);

  return (
    <main className="home-wrapper">
      <header className="home-hero">
        <span className="home-badge">Portofolio Undangan Digital</span>
        <h1>Undangan Pernikahan Online Modern & Elegan</h1>
        <p>
          Dilengkapi nama tamu personal, musik latar, hitung mundur, galeri
          foto, amplop digital, buku tamu real-time, serta generator link
          WhatsApp mandiri.
        </p>
      </header>

      <section className="catalog-grid">
        {clientList.map((client) => {
          const coupleName = `${client.namaPanggilanPria} & ${client.namaPanggilanWanita}`;

          return (
            <article key={client.slug} className="demo-card">
              <img
                src={client.ogImage}
                alt={`Preview ${coupleName}`}
                className="demo-thumb"
              />
              <div className="demo-body">
                <span className="demo-theme">
                  Tema: {client.labelTema || "Klasik Krem"}
                </span>
                <h2>{coupleName}</h2>
                <p className="demo-date">{client.tanggalTampil}</p>

                <div className="demo-actions">
                  <Link
                    href={`/${client.slug}?to=Tamu%20Spesial`}
                    className="btn-demo-primary"
                  >
                    Lihat Undangan
                  </Link>
                  <Link
                    href={`/kirim?client=${client.slug}`}
                    className="btn-demo-secondary"
                  >
                    Generator WA
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
