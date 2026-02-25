import Link from "next/link";
import type { WPMenuItem } from "@/lib/wordpress/types";

interface NavigationFooterProps {
  items: WPMenuItem[];
  siteName?: string;
}

export function NavigationFooter({
  items,
  siteName = "Your Site",
}: NavigationFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black text-white">
      <div className="mx-auto flex max-w-[1920px] flex-col items-center gap-sm px-sm py-lg desktop:flex-row desktop:justify-between desktop:px-md">
        <nav>
          <ul className="flex flex-wrap items-center justify-center gap-sm">
            {items.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.path || item.url}
                  target={item.target || undefined}
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-sm text-gray-500">
          &copy; {year} {siteName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
