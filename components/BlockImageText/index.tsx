import Image from "next/image";
import clsx from "clsx";
import type { BlockImageTextData } from "@/lib/wordpress/types";

type BlockImageTextProps = BlockImageTextData;

export function BlockImageText({
  heading,
  text,
  image,
  imagePosition = "left",
  theme = "light",
}: BlockImageTextProps) {
  const isDark = theme === "dark";

  return (
    <section
      className={clsx(
        "py-lg",
        isDark ? "bg-black text-white" : "bg-white text-black"
      )}
    >
      <div
        className={clsx(
          "mx-auto flex max-w-[1920px] flex-col gap-md px-sm desktop:flex-row desktop:items-center desktop:px-md",
          imagePosition === "right" && "desktop:flex-row-reverse"
        )}
      >
        {/* Image */}
        <div className="relative aspect-4/3 w-full overflow-hidden rounded-image desktop:w-1/2">
          {image?.sourceUrl && (
            <Image
              src={image.sourceUrl}
              alt={image.altText || ""}
              fill
              className="object-cover"
              sizes="(max-width: 1180px) 100vw, 50vw"
            />
          )}
        </div>

        {/* Text */}
        <div className="flex w-full flex-col gap-xs desktop:w-1/2">
          <h2 className="text-3xl font-bold desktop:text-4xl">{heading}</h2>
          <div
            className={clsx("prose max-w-none", isDark && "prose-invert")}
            dangerouslySetInnerHTML={{ __html: text }}
          />
        </div>
      </div>
    </section>
  );
}
