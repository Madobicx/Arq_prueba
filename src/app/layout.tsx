import type { Metadata } from "next";
import "./[locale]/globals.css";
import { Montserrat, Italiana, Cormorant_Garamond } from "next/font/google";
import localFont from "next/font/local";
import { space } from "postcss/lib/list";

export const metadata: Metadata = {
  title: "Harmoni Builders",
  description: "HARMONI BUILDERS",
};

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["100","200","300","400","500","600","700","800","900"]
}); 

const italiana = Italiana({
  variable: "--font-italiana",
  subsets: ["latin"],
  weight: ["400"]
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "700"]
});


const northstar = localFont({
  src: [{ path: "./fonts/northstarexpandital.ttf", weight: "400", style: "italic" }],
  display: "swap",
  variable: "--font-northstar",
});


// const spacesuperstars = localFont({
//   src: [{path: "./fonts/SpaceSuperstars.ttf", weight: "400", style:"italic"}],
//   display: "swap",
//   variable: "--font-spacesuperstars",
// });

const spacesuperstars = localFont({
  src: [
    { path: "./fonts/SpaceSuperstars.woff2", weight: "400", style: "normal" },
    { path: "./fonts/SpaceSuperstars.ttf", weight: "400", style: "normal" },
  ],
  display: "swap",
  variable: "--font-spacesuperstars",
});


const MBfont = localFont({
  src: [{path: "./fonts/Regular.ttf", weight: "400", style:"normal"}],
  display: "swap",
  variable: "--font-MBfont",
});



export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return ( 
    <html>
      <body className={`${montserrat.className} ${italiana.variable} ${cormorantGaramond.variable} ${northstar.variable} ${spacesuperstars.variable} ${MBfont.variable} antialiased font-sans`}>{children}</body>
    </html>
  );
}