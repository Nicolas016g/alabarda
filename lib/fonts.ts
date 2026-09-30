import { Archivo, Work_Sans } from "next/font/google";
import localFont from "next/font/local";

export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
  fallback: ["Arial Narrow", "system-ui", "sans-serif"],
});

export const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const blankMagic = localFont({
  src: "../public/assets/marca/fonts/blank-magic.ttf",
  weight: "400",
  style: "normal",
  variable: "--font-magic-local",
  display: "swap",
  fallback: ["Georgia", "serif"],
});
