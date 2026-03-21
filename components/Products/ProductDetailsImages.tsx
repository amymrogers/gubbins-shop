"use client";

import Image from "next/image";
import { useState } from "react";
import { twMerge } from "tailwind-merge";

export function ProductDetailsImages({
  mainImage,
  images,
  name,
  isOutOfStock,
}: {
  mainImage: string;
  images: string[];
  name: string;
  isOutOfStock: boolean;
}) {
  const allImages = [mainImage, ...images];
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="relative flex-1">
      <div className="flex flex-col gap-5">
        {/* main image */}
        <div className="overflow-hidden rounded-2xl aspect-video md:aspect-8/6 bg-surface flex-1 outline outline-border-dark">
          <Image
            src={allImages[activeIndex]}
            className={twMerge(
              "w-full h-full object-cover",
              isOutOfStock && "saturate-40 opacity-30",
            )}
            loading="eager"
            alt={name}
            width={800}
            height={600}
          />
        </div>

        {/* thumbnails */}
        {allImages.length > 1 && (
          <div className="flex gap-3 m-auto md:m-0">
            {allImages.map((image, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={twMerge(
                  "overflow-hidden rounded-lg aspect-square w-16 md:w-24 bg-surface cursor-pointer ring-3 ring-transparent transition-all duration-200 outline outline-border-dark",
                  activeIndex === i && "ring-primary",
                )}
              >
                <Image
                  src={image}
                  className="w-full h-full object-cover"
                  loading="eager"
                  alt={`${name} ${i + 1}`}
                  width={200}
                  height={200}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {isOutOfStock && (
        <div className="bg-label text-on-label absolute top-4 -right-3 px-2 py-1 rounded text-xs tracking-widest font-mono uppercase font-medium">
          Sold out!
        </div>
      )}
    </div>
  );
}
