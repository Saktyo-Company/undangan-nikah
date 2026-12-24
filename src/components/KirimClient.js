"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import "./KirimClient.css";

const MESSAGE_PRESETS = {
  islami: {
    label: "Formal Islami",
    template: `Assalamu'alaikum Warahmatullahi Wabarakatuh

Kepada Yth.
Bapak/Ibu/Saudara/i {nama}

Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:

*{mempelai}*
{tanggal}

Berikut tautan undangan digital kami untuk informasi lengkap acara:
{link}

Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.

Wassalamu'alaikum Warahmatullahi Wabarakatuh

Kami yang berbahagia,
{mempelai}`,
  },
  umum: {
    label: "Formal Umum",
    template: `Kepada Yth.
Bapak/Ibu/Saudara/i {nama}

Dengan penuh rasa syukur dan hormat, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:

*{mempelai}*
{tanggal}

Informasi lengkap mengenai lokasi dan waktu acara dapat diakses melalui tautan berikut:
{link}

Besar harapan kami agar Bapak/Ibu/Saudara/i dapat hadir dan memberikan doa restu. Terima kasih.

Salam hangat,
{mempelai}`,
  },
  santai: {
    label: "Santai / Teman",
    template: `Halo {nama}!

Kabar bahagia nih, kami mau menikah dan bakal senang banget kalau kamu bisa ikut merayakan hari spesial kami:

*{mempelai}*
{tanggal}

Detail acara, lokasi, dan RSVP bisa langsung cek di sini ya:
{link}

Ditunggu kehadiran dan doa restunya!`,
  },
};

export default function KirimClient({ client }) {
  const coupleName = `${client.namaPanggilanPria} & ${client.namaPanggilanWanita}`;
  const storageKey = `dn_sent_${client.slug}`;
  const guestListKey = `dn_guests_${client.slug}`;

  const [origin, setOrigin] = useState("");
  const [guestInput, setGuestInput] = useState("");
  const [presetKey, setPresetKey] = useState("islami");
  const [messageTemplate, setMessageTemplate] = useState(
    MESSAGE_PRESETS.islami.template,
  );
  const [sentMap, setSentMap] = useState({});
  const [copiedId, setCopiedId] = useState(null);

  // Ambil domain aktif secara otomatis & muat riwayat dari HP pengantin
  useEffect(() => {
    const timer = setTimeout(() => {
      setOrigin(window.location.origin);

      try {
        const savedSent = localStorage.getItem(storageKey);
        if (savedSent) setSentMap(JSON.parse(savedSent));

        const savedGuests = localStorage.getItem(guestListKey);
        if (savedGuests) setGuestInput(savedGuests);
      } catch {
        // Abaikan jika browser memblokir localStorage
      }
    }, 0);

    return () => clearTimeout(timer);
  }, [storageKey, guestListKey]);

  // Simpan daftar tamu otomatis setiap kali pengantin mengetik
  const handleGuestInputChange = (e) => {
    const val = e.target.value;
    setGuestInput(val);
    try {
      localStorage.setItem(guestListKey, val);
    } catch {
      // Abaikan
    }
  };

  const handlePresetChange = (key) => {
    setPresetKey(key);
    setMessageTemplate(MESSAGE_PRESETS[key].template);
  };

  // Ubah teks multi-baris menjadi daftar tamu bersih (hilangkan baris kosong)
  const guests = useMemo(() => {
    return guestInput
      .split("\n")
      .map((name) => name.trim())
      .filter((name) => name.length > 0);
  }, [guestInput]);

  const buildLink = (guestName) => {
    const base = origin || "";
    return `${base}/${client.slug}?to=${encodeURIComponent(guestName)}`;
  };

  const buildMessage = (guestName) => {
    const link = buildLink(guestName);
    return messageTemplate
      .replaceAll("{nama}", guestName)
      .replaceAll("{mempelai}", coupleName)
      .replaceAll("{tanggal}", client.tanggalTampil || "")
      .replaceAll("{link}", link);
  };

  const markAsSent = (guestName, status = true) => {
    const updated = { ...sentMap, [guestName]: status };
    setSentMap(updated);
    try {
      localStorage.setItem(storageKey, JSON.stringify(updated));
    } catch {
      // Abaikan
    }
  };

  const handleCopy = async (text, id) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      alert("Gagal menyalin otomatis. Silakan salin secara manual.");
    }
  };

  const handleSendWa = (guestName) => {
    const message = buildMessage(guestName);
    markAsSent(guestName, true);
    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const handleResetSent = () => {
    if (!window.confirm("Reset semua tanda 'Sudah Dikirim' pada daftar ini?")) {
      return;
    }
    setSentMap({});
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // Abaikan
    }
  };

  const sentCount = guests.filter((name) => sentMap[name]).length;

  return (
    <div className="pk-page">
      <div className="pk-wrap">
        {/* HEADER */}
        <header className="pk-header">
          <div>
            <span className="pk-eyebrow">GENERATOR SEBAR UNDANGAN PRIVAT</span>
            <h1>{coupleName}</h1>
            <p className="pk-meta">
              {client.tanggalTampil} • Tema {client.labelTema || "Eksklusif"}
            </p>
          </div>

          <Link
            href={`/${client.slug}?to=Tamu+Undangan`}
            target="_blank"
            className="pk-btn pk-btn-outline"
          >
            Buka Undangan ↗
          </Link>
        </header>

        <div className="pk-grid">
          {/* KOLOM KIRI: INPUT TAMU & TEMPLATE PESAN */}
          <div className="pk-col">
            <section className="pk-card">
              <div className="pk-card-head">
                <h2>1. Daftar Nama Tamu</h2>
                <span className="pk-badge">{guests.length} Tamu</span>
              </div>
              <p className="pk-help">
                Ketik atau tempel daftar nama tamu (pisahkan dengan{" "}
                <strong>Enter</strong> untuk menambahkan banyak tamu sekaligus).
              </p>

              <textarea
                className="pk-textarea"
                rows={7}
                placeholder={`Contoh:\nBapak Budi Santoso & Keluarga\nNafiah\nRizky Pratama & Partner`}
                value={guestInput}
                onChange={handleGuestInputChange}
              />

              {guestInput && (
                <div className="pk-input-footer">
                  <button
                    type="button"
                    className="pk-link-danger"
                    onClick={() =>
                      handleGuestInputChange({ target: { value: "" } })
                    }
                  >
                    Bersihkan daftar
                  </button>
                </div>
              )}
            </section>

            <section className="pk-card">
              <h2>2. Teks Pengantar WhatsApp</h2>
              <p className="pk-help">
                Pilih gaya bahasa atau ubah teks sesuai keinginan. Jangan hapus{" "}
                <code>{"{nama}"}</code> dan <code>{"{link}"}</code>.
              </p>

              <div className="pk-presets">
                {Object.entries(MESSAGE_PRESETS).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    className={`pk-preset-btn ${
                      presetKey === key ? "is-active" : ""
                    }`}
                    onClick={() => handlePresetChange(key)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <textarea
                className="pk-textarea pk-textarea-msg"
                rows={10}
                value={messageTemplate}
                onChange={(e) => setMessageTemplate(e.target.value)}
              />
            </section>
          </div>

          {/* KOLOM KANAN: HASIL SIAP KIRIM */}
          <div className="pk-col">
            <section className="pk-card pk-card-sticky">
              <div className="pk-card-head">
                <div>
                  <h2>3. Kirim ke Tamu</h2>
                  <p className="pk-progress">
                    Terkirim: <strong>{sentCount}</strong> dari{" "}
                    <strong>{guests.length}</strong> tamu
                  </p>
                </div>

                {sentCount > 0 && (
                  <button
                    type="button"
                    className="pk-link-muted"
                    onClick={handleResetSent}
                  >
                    Reset status
                  </button>
                )}
              </div>

              {guests.length === 0 ? (
                <div className="pk-empty">
                  <p>
                    Masukkan minimal 1 nama tamu di kolom{" "}
                    <strong>Daftar Nama Tamu</strong> untuk membuat link dan
                    pesan WhatsApp otomatis.
                  </p>
                </div>
              ) : (
                <div className="pk-guest-list">
                  {guests.map((guestName, index) => {
                    const isSent = Boolean(sentMap[guestName]);
                    const link = buildLink(guestName);
                    const fullMsg = buildMessage(guestName);
                    const linkId = `link-${index}`;
                    const msgId = `msg-${index}`;

                    return (
                      <div
                        key={`${guestName}-${index}`}
                        className={`pk-guest-item ${isSent ? "is-sent" : ""}`}
                      >
                        <div className="pk-guest-top">
                          <div className="pk-guest-name-wrap">
                            <span className="pk-guest-num">{index + 1}.</span>
                            <strong>{guestName}</strong>
                          </div>

                          <button
                            type="button"
                            className={`pk-status-pill ${
                              isSent ? "is-sent" : ""
                            }`}
                            onClick={() => markAsSent(guestName, !isSent)}
                            title="Klik untuk ubah status kirim"
                          >
                            {isSent ? "✓ Terkirim" : "Belum dikirim"}
                          </button>
                        </div>

                        <div className="pk-guest-url">{link}</div>

                        <div className="pk-guest-actions">
                          <button
                            type="button"
                            className="pk-btn pk-btn-wa"
                            onClick={() => handleSendWa(guestName)}
                          >
                            Kirim WA
                          </button>
                          <button
                            type="button"
                            className="pk-btn pk-btn-soft"
                            onClick={() => handleCopy(fullMsg, msgId)}
                          >
                            {copiedId === msgId ? "Tersalin ✓" : "Salin Teks"}
                          </button>
                          <button
                            type="button"
                            className="pk-btn pk-btn-soft"
                            onClick={() => handleCopy(link, linkId)}
                          >
                            {copiedId === linkId ? "Tersalin ✓" : "Salin Link"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
