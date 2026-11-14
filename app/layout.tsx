import type { Metadata } from "next";
import { Saira, Tektur } from "next/font/google";
import Backdrop from "@/components/Backdrop";
import { Footer } from "@/components/Chrome";
import HudFrame from "@/components/HudFrame";
import Menu from "@/components/Menu";
import { site } from "@/lib/site";
import "./globals.css";

const display = Tektur({ variable: "--font-display", subsets: ["latin"] });
const body = Saira({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Backdrop />
        <HudFrame />
        <Menu />
        <main id="main">{children}</main>
        <Footer />
        <div className="overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
