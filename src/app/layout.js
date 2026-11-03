import { Geist, Geist_Mono } from "next/font/google";
import Template from "@/components/layout/Template";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "P-O-A",
  description: "P-O-A is a research-led design studio.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Template>{children}</Template>
      </body>
    </html>
  );
}
