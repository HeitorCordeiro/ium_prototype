import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AppContextProvider } from "../context/AppContext";
import "./globals.css"; // O Next.js usa um arquivo CSS global

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "YouReka",
  description: "Seu espaço para focar e interagir.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={`${inter.className} bg-background text-foreground`}>
        <AppContextProvider>
          {children}
        </AppContextProvider>
      </body>
    </html>
  );
}

