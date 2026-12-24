import Link from "next/link";
import { clients } from "../data/clients";
import "./home.css";

// === PENGATURAN UTAMA USAHA ANDA (UBAH DI SINI) ===
const BRAND_NAME = "Digital Nest";
const WHATSAPP_NUMBER = "6281996023287";

function createWaLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const FEATURES = [
  {
    number: "01",
    title: "Custom Nama Tamu Tanpa Batas",
    desc: "Sapa setiap tamu secara personal di halaman sampul undangan dengan link unik yang mudah dibuat sendiri.",
  },
  {
    number: "02",
    title: "RSVP & Buku Tamu Real-Time",
    desc: "Tamu dapat mengonfirmasi kehadiran serta menuliskan doa restu yang langsung tersimpan otomatis.",
  },
  {
    number: "03",
    title: "Amplop Digital Praktis",
    desc: "Dilengkapi tombol salin nomor rekening bank atau e-wallet dalam satu klik untuk memudahkan tamu.",
  },
  {
    number: "04",
    title: "Musik Latar & Galeri Lightbox",
    desc: "Backsound romantis yang otomatis berputar saat undangan dibuka serta galeri foto yang dapat diperbesar.",
  },
  {
    number: "05",
    title: "Hitung Mundur & Google Maps",
    desc: "Penghitung waktu otomatis menuju hari bahagia beserta penunjuk arah langsung ke lokasi acara.",
  },
  {
    number: "06",
    title: "Pratinjau WhatsApp Rapi",
    desc: "Saat tautan dibagikan di WhatsApp, foto sampul, judul acara, dan tanggal langsung tampil profesional.",
  },
];

const PACKAGES = [
  {
    name: "Paket Basic",
    price: "Rp 49.000",
    subtitle: "Cocok untuk acara akad atau resepsi sederhana",
    popular: false,
    items: [
      "Pilihan 1 Tema (Klasik / Botanical / Editorial)",
      "Custom Nama Tamu Tak Terbatas",
      "Hitung Mundur & Link Google Maps",
      "Musik Latar Pilihan",
      "Masa Aktif 6 Bulan",
      "Revisi Teks Maksimal 2x",
    ],
  },
  {
    name: "Paket Signature",
    price: "Rp 99.000",
    subtitle: "Pilihan favorit dengan fitur lengkap siap sebar",
    popular: true,
    items: [
      "Bebas Pilih Semua Model Desain",
      "Custom Nama Tamu + Halaman Generator WA",
      "RSVP & Buku Tamu Real-Time",
      "Amplop Digital (Hingga 3 Rekening/E-Wallet)",
      "Galeri Foto Hingga 8 Foto + Lightbox",
      "Masa Aktif 1 tahun & Revisi Fleksibel",
    ],
  },
  {
    name: "Paket Exclusive",
    price: "Rp 149.000",
    subtitle: "Penyesuaian warna, detail khusus, dan prioritas",
    popular: false,
    items: [
      "Semua Fitur Paket Signature",
      "Request Penyesuaian Palet Warna & Font",
      "Pengerjaan Prioritas (Selesai di Hari yang Sama)",
      "Bantuan Input & Penataan Foto Pre-Wedding",
      "Galeri Foto Hingga 12 Foto",
      "Masa Aktif Selamanya",
    ],
  },
];

const STEPS = [
  {
    step: "1",
    title: "Pilih Tema & Paket",
    desc: "Jelajahi katalog demo di atas dan tentukan model desain serta paket yang sesuai kebutuhan acara Anda.",
  },
  {
    step: "2",
    title: "Kirim Data via WhatsApp",
    desc: "Klik tombol pesan, lalu kirimkan nama mempelai, jadwal, lokasi Maps, nomor rekening, dan foto.",
  },
  {
    step: "3",
    title: "Pengerjaan & Preview",
    desc: "Tim kami menyusun undangan Anda dalam 1×24 jam, kemudian mengirimkan tautan pratinjau untuk dicek.",
  },
  {
    step: "4",
    title: "Revisi & Siap Disebar",
    desc: "Setelah semua detail disetujui, undangan aktif penuh dan siap Anda bagikan ke seluruh tamu undangan.",
  },
];

export const metadata = {
  title: `${BRAND_NAME} — Jasa Undangan Pernikahan Digital Elegan`,
  description:
    "Buat undangan pernikahan digital yang elegan, cepat dibuka, dengan custom nama tamu, RSVP real-time, galeri, dan amplop digital.",
};

export default function HomePage() {
  const demoClients = Object.values(clients).filter(
    (client) => client.isDemo === true,
  );

  return (
    <div className="lp-page">
      {/* NAVBAR */}
      <nav className="lp-nav">
        <div className="lp-wrap lp-nav-inner">
          <a href="#top" className="lp-brand">
            {BRAND_NAME}
          </a>

          <div className="lp-nav-links">
            <a href="#katalog">Katalog</a>
            <a href="#fitur">Fitur</a>
            <a href="#harga">Harga</a>
            <a href="#cara-pesan">Cara Pesan</a>
          </div>

          <a
            href={createWaLink(
              `Halo ${BRAND_NAME}, saya ingin konsultasi pemesanan undangan pernikahan digital.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="lp-btn lp-btn-sm"
          >
            Pesan via WA
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header id="top" className="lp-hero">
        <div className="lp-wrap lp-hero-inner">
          <span className="lp-eyebrow">JASA UNDANGAN PERNIKAHAN DIGITAL</span>
          <h1 className="lp-hero-title">
            Undangan Pernikahan Digital yang <em>Elegan</em>, Cepat, dan
            Berkesan
          </h1>
          <p className="lp-hero-desc">
            Bagikan kabar bahagia Anda dengan desain berkelas yang rapi di semua
            layar HP. Dilengkapi custom nama tamu, RSVP real-time, amplop
            digital, dan pratinjau WhatsApp yang profesional.
          </p>

          <div className="lp-hero-actions">
            <a href="#katalog" className="lp-btn lp-btn-primary">
              Lihat Katalog Tema
            </a>
            <a
              href={createWaLink(
                `Halo ${BRAND_NAME}, saya ingin tanya-tanya tentang jasa undangan pernikahan digital.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="lp-btn lp-btn-outline"
            >
              Konsultasi WhatsApp
            </a>
          </div>

          <div className="lp-trust-bar">
            <div className="lp-trust-item">
              <strong>1×24 Jam</strong>
              <span>Proses Pengerjaan</span>
            </div>
            <div className="lp-trust-item">
              <strong>3 Model Unik</strong>
              <span>Layout Berbeda Total</span>
            </div>
            <div className="lp-trust-item">
              <strong>Unlimited</strong>
              <span>Custom Nama Tamu</span>
            </div>
          </div>
        </div>
      </header>

      {/* KATALOG TEMA */}
      <section id="katalog" className="lp-section">
        <div className="lp-wrap">
          <div className="lp-section-head">
            <span className="lp-eyebrow">PILIHAN MODEL DESAIN</span>
            <h2>Katalog Demo Undangan</h2>
            <p>
              Setiap tema memiliki struktur tata letak, tipografi, dan karakter
              visual yang berbeda—bukan sekadar ganti warna.
            </p>
          </div>

          <div className="lp-catalog-grid">
            {demoClients.map((client) => {
              const coupleName = `${client.namaPanggilanPria} & ${client.namaPanggilanWanita}`;
              const themeLabel = client.labelTema || "Klasik Krem";

              return (
                <article key={client.slug} className="lp-demo-card">
                  <div className="lp-demo-thumb">
                    <img src={client.ogImage} alt={`Demo ${themeLabel}`} />
                    <span className="lp-demo-badge">{themeLabel}</span>
                  </div>

                  <div className="lp-demo-body">
                    <h3>{themeLabel}</h3>
                    <p className="lp-demo-sub">
                      Demo: {coupleName} • {client.tanggalTampil}
                    </p>

                    <div className="lp-demo-actions">
                      <Link
                        href={`/${client.slug}?to=Tamu+Undangan`}
                        className="lp-btn lp-btn-outline lp-btn-full"
                      >
                        Lihat Demo
                      </Link>
                      <a
                        href={createWaLink(
                          `Halo ${BRAND_NAME}, saya tertarik memesan undangan digital dengan tema "${themeLabel}". Boleh info detailnya?`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="lp-btn lp-btn-primary lp-btn-full"
                      >
                        Pilih Tema Ini
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FITUR UNGGULAN */}
      <section id="fitur" className="lp-section lp-section-alt">
        <div className="lp-wrap">
          <div className="lp-section-head">
            <span className="lp-eyebrow">KENAPA MEMILIH KAMI</span>
            <h2>Fitur Lengkap Siap Pakai</h2>
            <p>
              Semua yang dibutuhkan pasangan modern untuk menyebarkan undangan
              secara praktis, rapi, dan tanpa repot cetak ulang.
            </p>
          </div>

          <div className="lp-features-grid">
            {FEATURES.map((feat) => (
              <div key={feat.number} className="lp-feature-card">
                <span className="lp-feature-num">{feat.number}</span>
                <h3>{feat.title}</h3>
                <p>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PAKET HARGA */}
      <section id="harga" className="lp-section">
        <div className="lp-wrap">
          <div className="lp-section-head">
            <span className="lp-eyebrow">TRANSPARAN & TERJANGKAU</span>
            <h2>Pilihan Paket Harga</h2>
            <p>
              Bayar sekali untuk seluruh tamu undangan Anda tanpa biaya tambahan
              tersembunyi.
            </p>
          </div>

          <div className="lp-pricing-grid">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className={`lp-price-card ${pkg.popular ? "is-popular" : ""}`}
              >
                {pkg.popular && (
                  <span className="lp-popular-tag">Paling Diminati</span>
                )}
                <h3>{pkg.name}</h3>
                <p className="lp-price-sub">{pkg.subtitle}</p>
                <div className="lp-price-amount">{pkg.price}</div>

                <ul className="lp-price-list">
                  {pkg.items.map((item) => (
                    <li key={item}>✓ {item}</li>
                  ))}
                </ul>

                <a
                  href={createWaLink(
                    `Halo ${BRAND_NAME}, saya ingin memesan ${pkg.name} (${pkg.price}). Bagaimana langkah selanjutnya?`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`lp-btn lp-btn-full ${
                    pkg.popular ? "lp-btn-primary" : "lp-btn-outline"
                  }`}
                >
                  Pesan {pkg.name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CARA PEMESANAN */}
      <section id="cara-pesan" className="lp-section lp-section-alt">
        <div className="lp-wrap">
          <div className="lp-section-head">
            <span className="lp-eyebrow">MUDAH & CEPAT</span>
            <h2>Alur Pemesanan</h2>
            <p>
              Cukup 4 langkah sederhana, undangan digital Anda langsung siap
              disebar ke keluarga dan kerabat.
            </p>
          </div>

          <div className="lp-steps-grid">
            {STEPS.map((item) => (
              <div key={item.step} className="lp-step-card">
                <div className="lp-step-circle">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA PENUTUP */}
      <section className="lp-cta-banner">
        <div className="lp-wrap lp-cta-inner">
          <h2>Siap Membuat Undangan Hari Bahagia Anda?</h2>
          <p>
            Diskusikan tema, jadwal, atau permintaan khusus langsung dengan kami
            melalui WhatsApp. Konsultasi gratis sebelum memesan.
          </p>
          <a
            href={createWaLink(
              `Halo ${BRAND_NAME}, saya ingin konsultasi dan pesan undangan pernikahan digital.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="lp-btn lp-btn-light"
          >
            Chat WhatsApp Sekarang
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="lp-footer">
        <div className="lp-wrap lp-footer-inner">
          <div>
            <strong className="lp-footer-brand">{BRAND_NAME}</strong>
            <p>Jasa pembuatan undangan pernikahan digital modern & elegan.</p>
          </div>

          <div className="lp-footer-links">
            <a href="#katalog">Katalog</a>
            <a href="#harga">Harga</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
