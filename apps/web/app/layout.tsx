import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Providers } from "@/components/providers";
import { WebMcp } from "@/components/web-mcp";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://deagil.com"),
  title: { default: "Dylan Gilchrist", template: "%s — Dylan Gilchrist" },
  description:
    "Software & product engineer, building platform systems for startups, accelerators, and financial services.",
};

export default function RootLayout({ children, modal }: { children: ReactNode; modal: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
          {modal}
        </Providers>
        <WebMcp />
      </body>
    </html>
  );
}
