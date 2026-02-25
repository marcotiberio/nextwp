import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { fetchWP } from "@/lib/wordpress/client";
import { GET_MENU } from "@/lib/wordpress/queries/menus";
import type { WPMenu, WPMenuItem } from "@/lib/wordpress/types";

import { NavigationMain } from "@/components/NavigationMain";
import { NavigationFooter } from "@/components/NavigationFooter";
import { CookieConsent } from "@/components/CookieConsent";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Next WP Boilerplate",
    template: "%s | Next WP Boilerplate",
  },
  description: "A headless WordPress boilerplate built with Next.js",
};

async function getMenuItems(location: string): Promise<WPMenuItem[]> {
  try {
    const data = await fetchWP<{ menus: { nodes: WPMenu[] } }>(GET_MENU, {
      location,
    });
    return data.menus.nodes[0]?.menuItems.nodes ?? [];
  } catch {
    // Fallback if WP isn't connected yet
    return [];
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [headerItems, footerItems] = await Promise.all([
    getMenuItems("PRIMARY"),
    getMenuItems("FOOTER"),
  ]);

  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col">
        <NavigationMain items={headerItems} />

        {/* Main content — offset for fixed header */}
        <main className="flex-1 pt-[60px]">{children}</main>

        <NavigationFooter items={footerItems} />
        <CookieConsent />
      </body>
    </html>
  );
}
