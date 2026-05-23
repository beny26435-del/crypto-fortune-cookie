import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/lib/store";
import { Web3Providers } from "./providers";

export const metadata: Metadata = {
  title: "Crypto Fortune Cookie",
  description: "Crack a cookie. Receive your crypto destiny.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Web3Providers>
          <AppProvider>{children}</AppProvider>
        </Web3Providers>
      </body>
    </html>
  );
}
