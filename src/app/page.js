"use client";

import { useState, useEffect, useRef } from "react";
import { supabase } from "./lib/supabase";

export default function WeddingInvitation() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [guestName, setGuestName] = useState("Tamu Undangan");
  const audioRef = useRef(null);

  const [timeLeft, setTimeLeft] = useState({
    hari: 0,
    jam: 0,
    menit: 0,
    detik: 0,
  });

  const [formData, setFormData] = useState({
    nama: "",
    kehadiran: "Hadir",
    ucapan: "",
  });
  const [wishes, setWishes] = useState([]);
  const [isLoadingWishes, setIsLoadingWishes] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [copiedRek, setCopiedRek] = useState(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const galleryPhotos = [
    "/images/prewed-1.jpeg",
    "/images/prewed-2.jpeg",
    "/images/prewed-3.jpeg",
    "/images/prewed-4.jpeg",
  ];

  const bankAccounts = [
    {
      bank: "Bank BCA",
      noRek: "1234567890",
      atasNama: "Dimas Aditya",
    },
    {
      bank: "Bank Mandiri",
      noRek: "0987654321",
      atasNama: "Nabila Putri",
    },
  ];

  const handleCopyRekening = (noRek) => {
    navigator.clipboard.writeText(noRek);
    setCopiedRek(noRek);
    setTimeout(() => setCopiedRek(null), 2000);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const toParam = params.get("to");
    const timer = setTimeout(() => {
      if (toParam) {
        setGuestName(toParam);
      }
    }, 0);

    const fetchWishes = async () => {
      const { data, error } = await supabase
        .from("wishes")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {
        setWishes(data);
      }
      setIsLoadingWishes(false);
    };

    fetchWishes();

    const targetDate = new Date("2026-12-27T08:00:00").getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance > 0) {
        setTimeLeft({
          hari: Math.floor(distance / (1000 * 60 * 60 * 24)),
          jam: Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
          ),
          menit: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          detik: Math.floor((distance % (1000 * 60)) / 1000),
        });
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.nama.trim() || !formData.ucapan.trim() || isSubmitting)
      return;

    setIsSubmitting(true);

    const { data, error } = await supabase
      .from("wishes")
      .insert([
        {
          nama: formData.nama.trim(),
          kehadiran: formData.kehadiran,
          ucapan: formData.ucapan.trim(),
        },
      ])
      .select();

    if (!error && data) {
      setWishes([data[0], ...wishes]);
      setFormData({ nama: "", kehadiran: "Hadir", ucapan: "" });
    } else {
      alert("Error asli: " + error.message);
    }

    setIsSubmitting(false);
  };

  return (
    <main className="app-wrapper">
      <audio ref={audioRef} src="/music.mp3" loop />

      {/* COVER UNDANGAN */}
      <section className={`cover-overlay ${isOpened ? "opened" : ""}`}>
        <div className="cover-content">
          <p className="subtitle">THE WEDDING OF</p>
          <h1 className="couple-title">Dimas & Nabila</h1>
          <div className="guest-box">
            <span>Kepada Yth. Bapak/Ibu/Saudara/i:</span>
            <h3>{guestName}</h3>
          </div>
          <button className="btn-primary" onClick={handleOpenInvitation}>
            Buka Undangan
          </button>
        </div>
      </section>

      {/* KONTEN UTAMA */}
      <div className="invitation-container">
        {isOpened && (
          <button
            className="music-toggle"
            onClick={toggleMusic}
            aria-label="Toggle Musik"
          >
            {isPlaying ? "⏸" : "▶"}
          </button>
        )}

        <header className="section hero-section">
          <p className="subtitle">PERNIKAHAN</p>
          <h1 className="couple-title">Dimas & Nabila</h1>
          <p className="date-badge">Minggu, 27 Desember 2026</p>
          <p className="quote">
            “Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan
            untukmu pasangan hidup dari jenismu sendiri supaya kamu cenderung
            dan merasa tenteram kepadanya.”
          </p>
        </header>

        <section className="section couple-section">
          <h2 className="section-title">Mempelai</h2>
          <div className="card">
            <h3>Dimas Aditya, S.Kom.</h3>
            <p className="parents">Putra dari Bpk. Hendra & Ibu Ratna</p>
          </div>
          <div className="ampersand">&</div>
          <div className="card">
            <h3>Nabila Putri, S.E.</h3>
            <p className="parents">Putri dari Bpk. Surya & Ibu Dewi</p>
          </div>
        </section>

        <section className="section event-section">
          <h2 className="section-title">Menuju Hari Bahagia</h2>
          <div className="countdown-grid">
            <div className="time-box">
              <span>{timeLeft.hari}</span>
              <small>Hari</small>
            </div>
            <div className="time-box">
              <span>{timeLeft.jam}</span>
              <small>Jam</small>
            </div>
            <div className="time-box">
              <span>{timeLeft.menit}</span>
              <small>Menit</small>
            </div>
            <div className="time-box">
              <span>{timeLeft.detik}</span>
              <small>Detik</small>
            </div>
          </div>

          <div className="card event-card">
            <h3>Akad Nikah</h3>
            <p>Minggu, 27 Desember 2026</p>
            <p>Pukul 08.00 – 10.00 WIB</p>
            <p className="location">Masjid Agung Al-Ikhlas, Surakarta</p>
          </div>

          <div className="card event-card">
            <h3>Resepsi Pernikahan</h3>
            <p>Minggu, 27 Desember 2026</p>
            <p>Pukul 11.00 – 14.00 WIB</p>
            <p className="location">Gedung Graha Saba Buana, Surakarta</p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              Buka Google Maps
            </a>
          </div>
        </section>

        {/* === GALERI PRE-WEDDING === */}
        <section className="gallery-section">
          <h2>Galeri Momen</h2>
          <p className="section-desc">
            Potret kebahagiaan kami sebelum melangkah ke pelaminan.
          </p>

          <div className="gallery-grid">
            {galleryPhotos.map((src, index) => (
              <div
                key={index}
                className="gallery-item"
                onClick={() => setSelectedPhoto(src)}
              >
                <img
                  src={src}
                  alt={`Pre-wedding ${index + 1}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </section>

        {/* === AMPLOP DIGITAL === */}
        <section className="gift-section">
          <h2>Amplop Digital</h2>
          <p className="section-desc">
            Doa restu Anda merupakan karunia terindah bagi kami. Apabila
            berhalangan hadir dan ingin memberikan tanda kasih, dapat melalui
            rekening berikut:
          </p>

          <div className="gift-list">
            {bankAccounts.map((item, index) => (
              <div key={index} className="gift-card">
                <span className="gift-bank">{item.bank}</span>
                <p className="gift-number">{item.noRek}</p>
                <p className="gift-name">a.n. {item.atasNama}</p>
                <button
                  type="button"
                  className="btn-copy"
                  onClick={() => handleCopyRekening(item.noRek)}
                >
                  {copiedRek === item.noRek
                    ? "Tersalin ✓"
                    : "Salin Nomor Rekening"}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* === PREVIEW FOTO FULLSCREEN (LIGHTBOX) === */}
        {selectedPhoto && (
          <div
            className="lightbox-overlay"
            onClick={() => setSelectedPhoto(null)}
          >
            <img
              src={selectedPhoto}
              alt="Preview Foto"
              className="lightbox-img"
            />
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setSelectedPhoto(null)}
            >
              ×
            </button>
          </div>
        )}
        <section className="section rsvp-section">
          <h2 className="section-title">Konfirmasi Kehadiran & Ucapan</h2>
          <form className="card rsvp-form" onSubmit={handleSubmit}>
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
              <option value="Hadir">Hadir</option>
              <option value="Tidak Hadir">Maaf, Tidak Bisa Hadir</option>
            </select>
            <textarea
              rows="3"
              placeholder="Tuliskan ucapan & doa untuk mempelai..."
              value={formData.ucapan}
              onChange={(e) =>
                setFormData({ ...formData, ucapan: e.target.value })
              }
              required
            />
            <button
              type="submit"
              className="btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Mengirim..." : "Kirim Ucapan"}
            </button>
          </form>

          <div className="wishes-list">
            {isLoadingWishes ? (
              <p className="status-text">Memuat ucapan...</p>
            ) : wishes.length === 0 ? (
              <p className="status-text">
                Jadilah yang pertama memberikan ucapan.
              </p>
            ) : (
              wishes.map((item) => (
                <div key={item.id} className="wish-item">
                  <div className="wish-header">
                    <strong>{item.nama}</strong>
                    <span
                      className={`badge ${
                        item.kehadiran === "Hadir" ? "badge-yes" : "badge-no"
                      }`}
                    >
                      {item.kehadiran}
                    </span>
                  </div>
                  <p>{item.ucapan}</p>
                </div>
              ))
            )}
          </div>
        </section>

        <footer className="footer">
          <p>
            Merupakan suatu kehormatan bagi kami apabila Anda berkenan hadir.
          </p>
          <strong>Dimas & Nabila</strong>
        </footer>
      </div>
    </main>
  );
}
