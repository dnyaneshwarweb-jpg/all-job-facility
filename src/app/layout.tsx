import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "All Job Facility | Job Placement & Consultancy",
  description:
    "All Job Facility is a trusted placement consultancy providing BPO, Office, Industry, Labour and Promoter jobs across Maharashtra.",
  keywords: [
    "Job Consultancy",
    "Placement Agency",
    "BPO Jobs",
    "Office Jobs",
    "Industry Jobs",
    "Labour Supplier",
    "All Job Facility",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}