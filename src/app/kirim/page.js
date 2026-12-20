"use client";

import { useState, useEffect } from "react";
import { clients } from "../../data/clients";
import "./kirim.css";

const clientList = Object.values(clients);

export default function KirimUndanganPage() {
  const [selectedSlug, setSelectedSlug] = useState(clientList[0].slug);
  const [baseUrl, setBaseUrl] = useState(
    "https://undangan-nikah-gold-one.vercel.app",
  );
  const [guestInput, setGuestInput] = useState(
    "Bagas\nCalysta\nBagas & Calysta\nBudi Santoso & Keluarga",
  );
  const [templatePesan, setTemplatePesan] = useState(
    `Kepada Yth.
Bapak/Ibu/Saudara/i *[nama]*

Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:

*[mempelai]*

Info lengkap & konfirmasi kehadiran dapat diakses melalui tautan berikut:
[link]

Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.

Terima kasih.`,
  );
  const [copiedId, setCopiedId] = useState(null);

  
  // Otomatis pilih klien jika dibuka lewat /kirim?client=andi-siti
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const clientParam = params.get("client");
    if (!clientParam || !clients[clientParam]) return;

    const timer = setTimeout(() => {
      setSelectedSlug(clientParam);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const activeClient = clients[selectedSlug] || clientList[0];
  const namaMempelai = `${activeClient.namaPanggilanPria} & ${activeClient.namaPanggilanWanita}`;

  const daftarTamu = guestInput
    .split("\n")
    .map((nama) => nama.trim())
    .filter((nama) => nama !== "");

  const buatLink = (nama) => {
    const cleanUrl = baseUrl.replace(/\/$/, "");
    return `${cleanUrl}/${activeClient.slug}?to=${encodeURIComponent(nama)}`;
  };

  const buatPesan = (nama) => {
    const link = buatLink(nama);
    return templatePesan
      .replaceAll("[nama]", nama)
      .replaceAll("[mempelai]", namaMempelai)
      .replaceAll("[link]", link);
  };

  const handleCopy = (teks, id) => {
    navigator.clipboard.writeText(teks);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleShareWA = (nama) => {
    const pesan = buatPesan(nama);
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(pesan)}`;
    window.open(waUrl, "_blank");
  };

  return (
    <main className="kirim-container">
      <header className="kirim-header">
        <h1>Generator Link Undangan WA</h1>
        <p>
          Pilih pasangan mempelai, ketik daftar nama tamu (1 nama per baris),
          lalu kirim langsung ke WhatsApp.
        </p>
      </header>

      <section className="kirim-card">
        <div className="form-group">
          <label htmlFor="clientSelect">Pilih Pasangan Mempelai</label>
          <select
            id="clientSelect"
            value={selectedSlug}
            onChange={(e) => setSelectedSlug(e.target.value)}
          >
            {clientList.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.namaPanggilanPria} & {item.namaPanggilanWanita} (/
                {item.slug})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="baseUrl">Domain Website Undangan</label>
          <input
            id="baseUrl"
            type="text"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            placeholder="https://undangan-nikah-gold-one.vercel.app"
          />
        </div>

        <div className="form-group">
          <label htmlFor="guestInput">
            Daftar Nama Tamu ({daftarTamu.length} tamu)
          </label>
          <textarea
            id="guestInput"
            rows={5}
            value={guestInput}
            onChange={(e) => setGuestInput(e.target.value)}
            placeholder="Masukkan nama tamu, pisahkan dengan tombol Enter..."
          />
          <small>
            Tips: Tulis 1 nama per baris. Boleh memakai spasi atau tanda &.
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="templatePesan">
            Template Kata Pengantar WhatsApp
          </label>
          <textarea
            id="templatePesan"
            rows={8}
            value={templatePesan}
            onChange={(e) => setTemplatePesan(e.target.value)}
          />
          <small>
            Kode <strong>[nama]</strong>, <strong>[mempelai]</strong>, dan{" "}
            <strong>[link]</strong> akan diganti otomatis.
          </small>
        </div>
      </section>

      <section className="result-section">
        <h2>
          Daftar Siap Kirim — {namaMempelai} ({daftarTamu.length})
        </h2>

        {daftarTamu.length === 0 ? (
          <p className="empty-text">
            Belum ada nama tamu. Silakan ketik minimal 1 nama di atas.
          </p>
        ) : (
          <div className="guest-list">
            {daftarTamu.map((nama, index) => {
              const link = buatLink(nama);
              const pesan = buatPesan(nama);

              return (
                <div key={index} className="guest-item">
                  <div className="guest-info">
                    <strong>
                      {index + 1}. {nama}
                    </strong>
                    <a href={link} target="_blank" rel="noreferrer">
                      {link}
                    </a>
                  </div>

                  <div className="guest-actions">
                    <button
                      type="button"
                      className="btn-wa"
                      onClick={() => handleShareWA(nama)}
                    >
                      Kirim WhatsApp
                    </button>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => handleCopy(pesan, `pesan-${index}`)}
                    >
                      {copiedId === `pesan-${index}`
                        ? "Tersalin ✓"
                        : "Salin Pesan"}
                    </button>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => handleCopy(link, `link-${index}`)}
                    >
                      {copiedId === `link-${index}`
                        ? "Tersalin ✓"
                        : "Salin Link"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
