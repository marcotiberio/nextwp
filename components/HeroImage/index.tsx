import Image from "next/image";
import clsx from "clsx";
import type { HeroImageData } from "@/lib/wordpress/types";

type HeroImageProps = HeroImageData;

export function HeroImage({ heading, subheading, image, theme = "dark" }: HeroImageProps) {
  const isDark = theme === "dark";

  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden">
      {/* Background image */}
      {image?.sourceUrl && (
        <Image
          src={image.sourceUrl}
          alt={image.altText || ""}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      )}

      {/* Overlay */}
      <div
        className={clsx(
          "absolute inset-0",
          isDark ? "bg-black/50" : "bg-white/50"
        )}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1920px] px-sm desktop:px-md">
        <h1
          className={clsx(
            "text-4xl font-bold leading-tight tablet:text-5xl desktop:text-7xl",
            isDark ? "text-white" : "text-black"
          )}
        >
          {heading}
        </h1>
        {subheading && (
          <p
            className={clsx(
              "mt-sm max-w-2xl text-lg tablet:text-xl",
              isDark ? "text-gray-200" : "text-gray-700"
            )}
          >
            {subheading}
          </p>
        )}
      </div>
    </section>
  );
}
