import Link from "next/link";
import clsx from "clsx";
import type { BlockButtonsData } from "@/lib/wordpress/types";

type BlockButtonsProps = BlockButtonsData;

export function BlockButtons({
  buttons,
  alignment = "center",
}: BlockButtonsProps) {
  return (
    <section className="py-md">
      <div
        className={clsx("mx-auto flex max-w-[1920px] flex-wrap gap-xs px-sm desktop:px-md", {
          "justify-start": alignment === "left",
          "justify-center": alignment === "center",
          "justify-end": alignment === "right",
        })}
      >
        {buttons.map((button, index) => (
          <Link
            key={index}
            href={button.url}
            className={clsx(
              "inline-flex items-center rounded-button px-md py-xs text-sm font-medium transition-colors",
              button.style === "primary"
                ? "bg-blue text-white hover:bg-blueDark"
                : "border border-black bg-transparent text-black hover:bg-black hover:text-white"
            )}
          >
            {button.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
