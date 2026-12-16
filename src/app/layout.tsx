import type { Metadata } from "next";
import { Lilita_One } from "next/font/google";
import "./globals.css";

const lilita = Lilita_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-lilita",
});

export const metadata: Metadata = {
  title: "RewardEngine — A little more reward in every day",
  description:
    "RewardEngine creates innovative loyalty apps that make playing, engaging and earning rewards simple, fun and accessible to everyone.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={lilita.variable}>
      <body>{children}</body>
    </html>
  );
}
