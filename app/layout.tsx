import type { ReactNode } from "react";

export const metadata = {
  title: "URL Shortener",
  description: "A tiny URL shortener demo.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
