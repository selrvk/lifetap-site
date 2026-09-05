"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";

export default function ProductImage({
  src,
  alt,
  fit = "cover",
}: {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
}) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-mint/35">
        <ImageOff className="h-8 w-8" strokeWidth={1.5} />
        <span className="text-xs">Image coming soon</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 360px"
      className={fit === "cover" ? "object-cover" : "object-contain p-6"}
      onError={() => setErrored(true)}
    />
  );
}
