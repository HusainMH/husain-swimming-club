import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
// The design system is the single source of the look: tokens first, then component styles.
import "../design-system/tokens.css";
import "../design-system/components/bundle.css";
import "./app.css";
import { BookingProvider } from "@/lib/booking";
import { NavProvider } from "@/lib/nav";

export const metadata: Metadata = {
  title: "HuSaiN Swimming Club · Book a swim class",
  description: "Book swim classes for children aged 5–17 in about a minute.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#031B29",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <BookingProvider>
          <NavProvider>
            <div className="app">{children}</div>
          </NavProvider>
        </BookingProvider>
      </body>
    </html>
  );
}
