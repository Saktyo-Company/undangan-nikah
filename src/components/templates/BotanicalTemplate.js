"use client";

import { useInvitation } from "../../hooks/useInvitation";
import "./BotanicalTemplate.css";

function LeafOrnament({ className = "" }) {
  return (
    <svg
      className={`bt-leaf-svg ${className}`}
      viewBox="0 0 120 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 18C28 18 42 18 60 18C78 18 92 18 108 18"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d="M60 18C55 10 47 7 41 11C45 17 53 19 60 18Z"
        fill="currentColor"
        opacity="0.7"
      />
      <path
        d="M60 18C65 10 73 7 79 11C75 17 67 19 60 18Z"
        fill="currentColor"
        opacity="0.7"
      />
      <path
        d="M60 18C55 26 47 29 41 25C45 19 53 17 60 18Z"
        fill="currentColor"
        opacity="0.4"
      />
      <path
        d="M60 18C65 26 73 29 79 25C75 19 67 17 60 18Z"
        fill="currentColor"
        opacity="0.4"
      />
      <circle cx="60" cy="18" r="2.5" fill="currentColor" />
    </svg>
  );
}

export default function BotanicalTemplate({ client }) {
  const {
    isOpened,
    isPlaying,
    guestName,
    audioRef,
    timeLeft,
    formData,
    setFormData,
    wishes,
    isLoadingWishes,
    isSubmitting,
    copiedRek,
    selectedPhoto,
    setSelectedPhoto,
    handleCopyRekening,
    handleOpenInvitation,
    toggleMusic,
    handleSubmit,
  } = useInvitation(client);

  const coupleName = `${client.namaPanggilanPria} & ${client.namaPanggilanWanita}`;
  const initialPria = client.namaPanggilanPria?.charAt(0) || "";
  const initialWanita = client.namaPanggilanWanita?.charAt(0) || "";
  const heroPhoto = client.ogImage || client.galeri[0];

  return (
    <main className="bt-wrapper">
      <audio ref={audioRef} src={client.musik} loop />

      {/* COVER BINGKAI KUBAH BOTANICAL */}
      <section className={`bt-cover ${isOpened ? "opened" : ""}`}>
        <div className="bt-cover-arch">
          <div className="bt-cover-arch-inner">
            <LeafOrnament className="bt-cover-leaf" />
            <span className="bt-eyebrow">THE WEDDING OF</span>

            <h1 className="bt-cover-title">
              <span>{client.namaPanggilanPria}</span>
              <em className="bt-amp">&</em>
              <span>{client.namaPanggilanWanita}</span>
            </h1>

            <p className="bt-cover-date">{client.tanggalTampil}</p>

            <div className="bt-guest-pill">
              <span>Kepada Yth. Bapak/Ibu/Saudara/i</span>
              <strong>{guestName}</strong>
            </div>

            <button
              type="button"
              className="bt-btn-open"
              onClick={handleOpenInvitation}
            >
              Buka Undangan
            </button>
          </div>
        </div>
      </section>

      {/* KONTEN UTAMA */}
      <div className="bt-container">
        {isOpened && (
          <button
            type="button"
            className="bt-music-btn"
            onClick={toggleMusic}
            aria-label="Toggle Musik"
          >
            {isPlaying ? "❚❚" : "▶"}
          </button>
        )}

        {/* HERO FOTO KUBAH */}
        <header className="bt-hero">
          <span className="bt-eyebrow">WE ARE GETTING MARRIED</span>
          <h1 className="bt-hero-title">{coupleName}</h1>

          <div className="bt-arch-photo-frame">
            <img src={heroPhoto} alt={coupleName} className="bt-arch-photo" />
          </div>

          <div className="bt-date-chip">{client.tanggalTampil}</div>

          <p className="bt-quote">
            “Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan
            untukmu pasangan hidup dari jenismu sendiri supaya kamu cenderung
            dan merasa tenteram kepadanya.”
            <span>QS. Ar-Rum : 21</span>
          </p>
        </header>

        {/* COUNTDOWN KAPSUL */}
        <section className="bt-countdown-section">
          <div className="bt-countdown-row">
            <div className="bt-time-pill">
              <strong>{String(timeLeft.hari).padStart(2, "0")}</strong>
              <span>Hari</span>
            </div>
            <div className="bt-time-pill">
              <strong>{String(timeLeft.jam).padStart(2, "0")}</strong>
              <span>Jam</span>
            </div>
            <div className="bt-time-pill">
              <strong>{String(timeLeft.menit).padStart(2, "0")}</strong>
              <span>Menit</span>
            </div>
            <div className="bt-time-pill">
              <strong>{String(timeLeft.detik).padStart(2, "0")}</strong>
              <span>Detik</span>
            </div>
          </div>
        </section>

        {/* MEMPELAI BERDAMPINGAN (2 KOLOM) */}
        <section className="bt-section">
          <LeafOrnament />
          <span className="bt-eyebrow">PASANGAN MEMPELAI</span>
          <h2 className="bt-section-title">Mempelai Berbahagia</h2>

          <div className="bt-couple-grid">
            <div className="bt-person-card">
              <div className="bt-monogram-badge">{initialPria}</div>
              <span className="bt-role">Mempelai Pria</span>
              <h3>{client.namaLengkapPria}</h3>
              <p>{client.orangTuaPria}</p>
            </div>

            <div className="bt-person-card">
              <div className="bt-monogram-badge">{initialWanita}</div>
              <span className="bt-role">Mempelai Wanita</span>
              <h3>{client.namaLengkapWanita}</h3>
              <p>{client.orangTuaWanita}</p>
            </div>
          </div>
        </section>

        {/* JADWAL ACARA MODEL LINIMASA (TIMELINE) */}
        <section className="bt-section bt-section-tinted">
          <LeafOrnament />
          <span className="bt-eyebrow">SAVE THE DATE</span>
          <h2 className="bt-section-title">Rangkaian Acara</h2>

          <div className="bt-timeline">
            <div className="bt-timeline-item">
              <div className="bt-timeline-dot" />
              <div className="bt-timeline-card">
                <span className="bt-event-tag">Akad Nikah</span>
                <h3>{client.akad.tanggal}</h3>
                <p className="bt-event-time">{client.akad.waktu}</p>
                <p className="bt-event-loc">{client.akad.lokasi}</p>
              </div>
            </div>

            <div className="bt-timeline-item">
              <div className="bt-timeline-dot" />
              <div className="bt-timeline-card">
                <span className="bt-event-tag">Resepsi Pernikahan</span>
                <h3>{client.resepsi.tanggal}</h3>
                <p className="bt-event-time">{client.resepsi.waktu}</p>
                <p className="bt-event-loc">{client.resepsi.lokasi}</p>
                <a
                  href={client.resepsi.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bt-btn-map"
                >
                  Buka Google Maps
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* GALERI BINGKAI KUBAH */}
        <section className="bt-section">
          <LeafOrnament />
          <span className="bt-eyebrow">OUR MOMENTS</span>
          <h2 className="bt-section-title">Galeri Bahagia</h2>

          <div className="bt-gallery">
            {client.galeri.map((src, index) => (
              <div
                key={index}
                className={`bt-gallery-item ${
                  index % 3 === 0 ? "bt-gallery-arch" : ""
                }`}
                onClick={() => setSelectedPhoto(src)}
              >
                <img
                  src={src}
                  alt={`Momen ${coupleName} ${index + 1}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </section>

        {/* AMPLOP DIGITAL GAYA KARTU KADO */}
        <section className="bt-section bt-section-tinted">
          <LeafOrnament />
          <span className="bt-eyebrow">WEDDING GIFT</span>
          <h2 className="bt-section-title">Tanda Kasih</h2>
          <p className="bt-section-desc">
            Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Jika
            memberi adalah ungkapan tanda kasih, Anda dapat mengirimkannya
            melalui:
          </p>

          <div className="bt-gift-grid">
            {client.rekening.map((item, index) => (
              <div key={index} className="bt-gift-card">
                <div className="bt-gift-top">
                  <span className="bt-gift-bank">{item.bank}</span>
                  <button
                    type="button"
                    className="bt-btn-copy"
                    onClick={() => handleCopyRekening(item.noRek)}
                  >
                    {copiedRek === item.noRek ? "Tersalin ✓" : "Salin"}
                  </button>
                </div>
                <p className="bt-gift-rek">{item.noRek}</p>
                <p className="bt-gift-owner">a.n. {item.atasNama}</p>
              </div>
            ))}
          </div>
        </section>

        {/* RSVP & BUKU TAMU */}
        <section className="bt-section">
          <LeafOrnament />
          <span className="bt-eyebrow">RSVP & WISHES</span>
          <h2 className="bt-section-title">Ucapan & Doa Restu</h2>

          <form className="bt-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Nama Anda"
              value={formData.nama}
              onChange={(e) =>
                setFormData({ ...formData, nama: e.target.value })
              }
              required
            />
            <select
              value={formData.kehadiran}
              onChange={(e) =>
                setFormData({ ...formData, kehadiran: e.target.value })
              }
            >
              <option value="Hadir">InsyaAllah Hadir</option>
              <option value="Tidak Hadir">Maaf, Belum Bisa Hadir</option>
            </select>
            <textarea
              rows="3"
              placeholder="Tulis doa dan ucapan terbaik untuk mempelai..."
              value={formData.ucapan}
              onChange={(e) =>
                setFormData({ ...formData, ucapan: e.target.value })
              }
              required
            />
            <button
              type="submit"
              className="bt-btn-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Mengirim..." : "Kirim Ucapan"}
            </button>
          </form>

          <div className="bt-wishes">
            {isLoadingWishes ? (
              <p className="bt-status">Memuat ucapan...</p>
            ) : wishes.length === 0 ? (
              <p className="bt-status">
                Belum ada ucapan. Jadilah yang pertama mendoakan mempelai!
              </p>
            ) : (
              wishes.map((item) => (
                <article key={item.id} className="bt-wish-card">
                  <div className="bt-wish-head">
                    <strong>{item.nama}</strong>
                    <span
                      className={`bt-wish-pill ${
                        item.kehadiran === "Hadir" ? "is-yes" : "is-no"
                      }`}
                    >
                      {item.kehadiran}
                    </span>
                  </div>
                  <p>{item.ucapan}</p>
                </article>
              ))
            )}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bt-footer">
          <LeafOrnament />
          <p>Merupakan suatu kehormatan dan kebahagiaan bagi kami atas kehadiran serta doa restu Anda.</p>
          <strong>{coupleName}</strong>
        </footer>
      </div>

      {/* LIGHTBOX */}
      {selectedPhoto && (
        <div className="bt-lightbox" onClick={() => setSelectedPhoto(null)}>
          <img src={selectedPhoto} alt="Preview Foto" />
          <button
            type="button"
            className="bt-lightbox-close"
            onClick={() => setSelectedPhoto(null)}
          >
            ×
          </button>
        </div>
      )}
    </main>
  );
}