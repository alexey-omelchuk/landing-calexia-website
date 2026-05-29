"use client";

import { useState } from "react";
import Image from "next/image";

type YouTubeEmbedProps = {
  videoId: string;
  thumbnailUrl?: string; // URL de la miniatura personalizada
  title?: string;
};

export default function YouTubeEmbed({
  videoId,
  thumbnailUrl,
  title = "Agente RAG - CalexIA",
}: YouTubeEmbedProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  // Construir URL del iframe
  const videoSrc = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&vq=hd1440`;

  return (
    <div className="relative w-full max-w-3xl mx-auto aspect-video cursor-pointer overflow-hidden rounded-xl border border-slate-700 shadow-lg shadow-cyan-500/10 group">
      {!isPlaying ? (
        <div
          className="absolute inset-0 flex items-center justify-center bg-black"
          onClick={() => setIsPlaying(true)}
        >
          <Image
            src={thumbnailUrl || `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
            alt={title}
            fill
            objectFit="cover"
            className="transition-transform duration-300 group-hover:scale-105"
            unoptimized
          />
           <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors"></div>
          <div className="absolute w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-white/30">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-white pl-1"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      ) : (
        <iframe
          src={videoSrc}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        />
      )}
    </div>
  );
}
