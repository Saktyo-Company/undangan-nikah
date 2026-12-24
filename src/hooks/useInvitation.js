"use client";

import { useState, useEffect, useRef } from "react";
import { supabase } from "../app/lib/supabase";

export function useInvitation(client) {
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
        .eq("slug", client.slug)
        .order("created_at", { ascending: false });

      if (!error && data) {
        setWishes(data);
      }
      setIsLoadingWishes(false);
    };

    fetchWishes();

    const targetDate = new Date(client.targetCountdown).getTime();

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
  }, [client.slug, client.targetCountdown]);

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
          slug: client.slug,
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

  return {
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
  };
}