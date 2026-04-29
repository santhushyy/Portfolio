import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Santhushi Ekanayake | Data Scientist",
  description: "Futuristic Data Science Portfolio of Santhushi Ekanayake",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} antialiased min-h-screen selection:bg-neonBlue selection:text-black`}>
        {children}
      </body>
    </html>
  );
}
