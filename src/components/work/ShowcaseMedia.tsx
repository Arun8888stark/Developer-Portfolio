"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import type { Media } from "@/types/content";
import { ScreenPlaceholder } from "./ScreenPlaceholder";

/** The picture or screen recording shown on the monitor's screen. */
export function ShowcaseMedia({ media, name }: { media: Media; name: string }) {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  // A missing file can fail before React is ready to hear about it, so check once on load.
  useEffect(() => {
    const img = imgRef.current;
    const vid = videoRef.current;
    if ((img && img.complete && img.naturalWidth === 0) || vid?.error) setFailed(true);
  }, []);

  // Play the recording only while it's on screen.
  useEffect(() => {
    const v = videoRef.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.3 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  if (failed) {
    return (
      <ScreenPlaceholder
        name={name}
        label={media.type === "video" ? "Screen recording coming soon" : "Screenshot coming soon"}
      />
    );
  }

  if (media.type === "image") {
    return (
      <Image
        ref={imgRef}
        src={media.src}
        alt={media.alt}
        fill
        sizes="(min-width: 1024px) 640px, 100vw"
        onError={() => setFailed(true)}
        className="object-cover object-top"
      />
    );
  }

  return (
    <video
      ref={videoRef}
      src={media.src}
      poster={media.poster}
      aria-label={media.alt}
      muted
      loop
      playsInline
      preload="metadata"
      controls={Boolean(reduce)}
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-top"
    />
  );
}
