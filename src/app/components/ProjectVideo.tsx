"use client";

import { useEffect, useRef } from "react";

export default function ProjectVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let attemptedAutoplay = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio === 0 && video.muted) video.pause();
      if (entry.intersectionRatio < 0.4 || attemptedAutoplay || reducedMotion.matches || video.currentTime > 0 || !video.paused) return;

      attemptedAutoplay = true;
      void video.play().catch(() => {
        // Visitors can play the video with its native controls if autoplay is blocked.
      });
    }, { threshold: [0, 0.4] });

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      className="project-video__player"
      aria-label="Vídeo de apresentação do Condomínio Edy Mafra"
      poster="/images/edy-mafra-video-poster.webp"
      width={1024}
      height={576}
      preload="none"
      controls
      muted
      playsInline
    >
      <source src="/video/edy-mafra-apresentacao.mp4" type="video/mp4" />
      <a href="/video/edy-mafra-apresentacao.mp4">Abrir o vídeo do Condomínio Edy Mafra</a>
    </video>
  );
}
