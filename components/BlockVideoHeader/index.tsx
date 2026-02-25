"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import clsx from "clsx";
import type { BlockVideoHeaderData } from "@/lib/wordpress/types";

type BlockVideoHeaderProps = BlockVideoHeaderData;

export function BlockVideoHeader({
  heading,
  videoUrl,
  posterImage,
  theme = "dark",
}: BlockVideoHeaderProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isDark = theme === "dark";

  useEffect(() => {
    // Autoplay muted video for hero effect
    videoRef.current?.play().catch(() => {
      // Autoplay blocked — poster image will show
    });
  }, []);

  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden">
      {/* Video background */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        poster={posterImage?.sourceUrl}
      >
        <source src={videoUrl} type="video/mp4" />
      </video>

      {/* Fallback poster image (for browsers that block autoplay) */}
      {posterImage?.sourceUrl && (
        <Image
          src={posterImage.sourceUrl}
          alt={posterImage.altText || ""}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
      )}

      {/* Overlay */}
      <div
        className={clsx(
          "absolute inset-0 z-10",
          isDark ? "bg-black/50" : "bg-white/50"
        )}
      />

      {/* Content */}
      <div className="relative z-20 mx-auto w-full max-w-[1920px] px-sm desktop:px-md">
        <h1
          className={clsx(
            "text-4xl font-bold leading-tight tablet:text-5xl desktop:text-7xl",
            isDark ? "text-white" : "text-black"
          )}
        >
          {heading}
        </h1>
      </div>
    </section>
  );
}
