"use client";

import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";
import { BACKGROUND_MUSIC_SRC } from "@/lib/site-config";

export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasSource, setHasSource] = useState(true);

  useEffect(() => {
    const audio = new Audio(BACKGROUND_MUSIC_SRC);
    audio.loop = true;
    audio.volume = 0.35;
    audio.addEventListener("error", () => setHasSource(false));
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio || !hasSource) return;
    try {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        await audio.play();
        setIsPlaying(true);
      }
    } catch {
      setHasSource(false);
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label={isPlaying ? "Mute background music" : "Play background music"}
      title={
        hasSource
          ? isPlaying
            ? "Mute music"
            : "Play music"
          : "Add a track at /public/audio/background-music.mp3"
      }
      className="fixed bottom-5 right-5 z-[60] flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-espresso-light/80 text-gold-light shadow-lg backdrop-blur-sm transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold sm:bottom-6 sm:right-6"
    >
      {isPlaying ? (
        <Music size={18} className="animate-pulse" />
      ) : (
        <VolumeX size={18} />
      )}
    </button>
  );
}
