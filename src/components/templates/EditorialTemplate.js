"use client";

import { useInvitation } from "../../hooks/useInvitation";
import "./EditorialTemplate.css";

export default function EditorialTemplate({ client }) {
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

  const coupleName = `${client.namaPanggilanPria} &${client.namaPanggilanWanita}`;
  const initialPria = client.namaPanggilanPria?.charAt(0) || "";
  const initialWanita = client.namaPanggilanWanita?.charAt(0) || "";
  const heroPhoto = client.galeri[0] || client.ogImage;

  return (
    <main className="ed-wrapper">
      <audio ref={audioRef} src={client.musik} loop />

      {/* COVER KERTAS EDITORIAL */}
      <section className={`ed-cover ${isOpened ? "opened" : ""}`}>
        <div className="ed-cover-texture" />
        <div className="ed-cover-frame">
          <div className="ed-cover-top">
            <span className="ed-micro">THE WEDDING INVITATION</span>
            <span className="ed-micro">{client.tanggalTampil}</span>
          </div>

          <div className="ed-cover-center">
            <div className="ed-monogram" aria-hidden="true">
              <span>{initialPria}</span>
              <em className="ed-monogram-amp">&</em>
              <span>{initialWanita}</span>
            </div>

            <span className="ed-micro ed-cover-label">PERNIKAHAN</span>
            <h1 className="ed-cover-title">
              {client.namaPanggilanPria} <em className="ed-italic-amp">&</em>{" "}
              {client.namaPanggilanWanita}
            </h1>
          </div>

          <div className="ed-cover-bottom">
            <div className="ed-guest-line">
              <span className="ed-micro">KEPADA YTH.</span>
              <p className="ed-guest-name">{guestName}</p>
            </div>

            <button
              type="button"
              className="ed-btn-open"
              onClick={handleOpenInvitation}
            >
              Buka Undangan
            </button>
          </div>
        </div>
      </section>

      {/* KONTEN UTAMA EDITORIAL */}
      <div className="ed-container">
        {isOpened && (
          <button
            type="button"
            className="ed-music-btn"
            onClick={toggleMusic}
            aria-label="Toggle Musik"
          >
            {isPlaying ? "❚❚" : "▶"}
          </button>
        )}

        {/* HERO PHOTO FULL-BLEED */}
        <header className="ed-hero">
          <div className="ed-hero-photo-wrap">
            <img src={heroPhoto} alt={coupleName} className="ed-hero-photo" />
            <div className="ed-hero-gradient" />
            <div className="ed-hero-caption">
              <span className="ed-micro">SAVE THE DATE</span>
              <h1 className="ed-hero-title">{coupleName}</h1>
              <p className="ed-hero-date">{client.tanggalTampil}</p>
            </div>
          </div>

          <div className="ed-quote-strip">
            <p>
              “Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan
              untukmu pasangan hidup dari jenismu sendiri supaya kamu cenderung
              dan merasa tenteram kepadanya.”
            </p>
            <span className="ed-micro">QS. AR-RUM : 21</span>
          </div>
        </header>

        {/* COUNTDOWN TIPOGRAFI TERBUKA */}
        <section className="ed-countdown-strip">
          <div className="ed-time-cell">
            <strong>{String(timeLeft.hari).padStart(2, "0")}</strong>
            <span>Hari</span>
          </div>
          <div className="ed-time-cell">
            <strong>{String(timeLeft.jam).padStart(2, "0")}</strong>
            <span>Jam</span>
          </div>
          <div className="ed-time-cell">
            <strong>{String(timeLeft.menit).padStart(2, "0")}</strong>
            <span>Menit</span>
          </div>
          <div className="ed-time-cell">
            <strong>{String(timeLeft.detik).padStart(2, "0")}</strong>
            <span>Detik</span>
          </div>
        </section>

        {/* MEMPELAI ASIMETRIS */}
        <section className="ed-section">
          <div className="ed-section-head">
            <span className="ed-micro">01 — MEMPELAI</span>
            <h2>The Bride & Groom</h2>
          </div>

          <div className="ed-couple-layout">
            <div className="ed-person ed-person-left">
              <span className="ed-micro">MEMPELAI PRIA</span>
              <h3>{client.namaLengkapPria}</h3>
              <p>{client.orangTuaPria}</p>
            </div>

            <div className="ed-couple-divider">
              <span>&</span>
            </div>

            <div className="ed-person ed-person-right">
              <span className="ed-micro">MEMPELAI WANITA</span>
              <h3>{client.namaLengkapWanita}</h3>
              <p>{client.orangTuaWanita}</p>
            </div>
          </div>
        </section>

        {/* RANGKAIAN ACARA MODEL EDITORIAL */}
        <section className="ed-section">
          <div className="ed-section-head">
            <span className="ed-micro">02 — RANGKAIAN ACARA</span>
            <h2>Wedding Schedule</h2>
          </div>

          <div className="ed-schedule-list">
            <div className="ed-schedule-row">
              <div className="ed-schedule-tag">AKAD NIKAH</div>
              <div className="ed-schedule-detail">
                <h3>{client.akad.tanggal}</h3>
                <p className="ed-schedule-time">{client.akad.waktu}</p>
                <p className="ed-schedule-loc">{client.akad.lokasi}</p>
              </div>
            </div>

            <div className="ed-schedule-row">
              <div className="ed-schedule-tag">RESEPSI</div>
              <div className="ed-schedule-detail">
                <h3>{client.resepsi.tanggal}</h3>
                <p className="ed-schedule-time">{client.resepsi.waktu}</p>
                <p className="ed-schedule-loc">{client.resepsi.lokasi}</p>
                <a
                  href={client.resepsi.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ed-link-arrow"
                >
                  Lihat Lokasi di Google Maps ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* GALERI KOLASE EDITORIAL */}
        <section className="ed-section">
          <div className="ed-section-head">
            <span className="ed-micro">03 — GALERI</span>
            <h2>Captured Moments</h2>
          </div>

          <div className="ed-collage">
            {client.galeri.map((src, index) => (
              <div
                key={index}
                className={`ed-collage-item ed-collage-${index}`}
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

        {/* AMPLOP DIGITAL MINIMALIS */}
        <section className="ed-section">
          <div className="ed-section-head">
            <span className="ed-micro">04 — TANDA KASIH</span>
            <h2>Wedding Gift</h2>
            <p className="ed-lead">
              Doa restu Anda merupakan karunia terindah bagi kami. Apabila ingin
              memberikan tanda kasih, dapat melalui rekening berikut:
            </p>
          </div>

          <div className="ed-gift-list">
            {client.rekening.map((item, index) => (
              <div key={index} className="ed-gift-row">
                <div className="ed-gift-meta">
                  <span className="ed-micro">{item.bank}</span>
                  <p className="ed-gift-rek">{item.noRek}</p>
                  <p className="ed-gift-owner">a.n. {item.atasNama}</p>
                </div>
                <button
                  type="button"
                  className="ed-btn-ghost"
                  onClick={() => handleCopyRekening(item.noRek)}
                >
                  {copiedRek === item.noRek ? "Tersalin ✓" : "Salin"}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* RSVP & UCAPAN GAYA STATIONERY */}
        <section className="ed-section">
          <div className="ed-section-head">
            <span className="ed-micro">05 — RSVP & DOA</span>
            <h2>Wishes & Attendance</h2>
          </div>

          <form className="ed-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Nama Lengkap Anda"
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
              <option value="Hadir">Akan Hadir</option>
              <option value="Tidak Hadir">Maaf, Berhalangan Hadir</option>
            </select>
            <textarea
              rows="3"
              placeholder="Tuliskan doa & ucapan hangat untuk kedua mempelai..."
              value={formData.ucapan}
              onChange={(e) =>
                setFormData({ ...formData, ucapan: e.target.value })
              }
              required
            />
            <button
              type="submit"
              className="ed-btn-dark"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Mengirim..." : "Kirim Ucapan"}
            </button>
          </form>

          <div className="ed-wishes">
            {isLoadingWishes ? (
              <p className="ed-status">Memuat ucapan...</p>
            ) : wishes.length === 0 ? (
              <p className="ed-status">
                Jadilah yang pertama menuliskan doa restu.
              </p>
            ) : (
              wishes.map((item) => (
                <article key={item.id} className="ed-wish-row">
                  <div className="ed-wish-top">
                    <strong>{item.nama}</strong>
                    <span className="ed-wish-tag">{item.kehadiran}</span>
                  </div>
                  <p>{item.ucapan}</p>
                </article>
              ))
            )}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="ed-footer">
          <span className="ed-micro">TERIMA KASIH</span>
          <strong>{coupleName}</strong>
        </footer>
      </div>

      {/* LIGHTBOX */}
      {selectedPhoto && (
        <div className="ed-lightbox" onClick={() => setSelectedPhoto(null)}>
          <img src={selectedPhoto} alt="Preview Foto" />
          <button
            type="button"
            className="ed-lightbox-close"
            onClick={() => setSelectedPhoto(null)}
          >
            ×
          </button>
        </div>
      )}
    </main>
  );
}
