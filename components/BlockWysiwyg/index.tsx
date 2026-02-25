import clsx from "clsx";
import type { BlockWysiwygData } from "@/lib/wordpress/types";

type BlockWysiwygProps = BlockWysiwygData;

export function BlockWysiwyg({ content, theme = "light" }: BlockWysiwygProps) {
  const isDark = theme === "dark";

  return (
    <section
      className={clsx(
        "py-lg",
        isDark ? "bg-black text-white" : "bg-white text-black"
      )}
    >
      <div className="mx-auto max-w-3xl px-sm desktop:px-md">
        <div
          className={clsx(
            "prose max-w-none",
            isDark && "prose-invert"
          )}
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </section>
  );
}
