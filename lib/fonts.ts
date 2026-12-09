import { Baskervville, Geist_Mono, Source_Sans_3 } from "next/font/google";

export const bodyFont = Source_Sans_3({
  variable: "--portfolio-body",
  subsets: ["latin"],
  display: "swap",
});

export const displayFont = Baskervville({
  variable: "--portfolio-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const monoFont = Geist_Mono({
  variable: "--portfolio-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});
