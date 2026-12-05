import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import "../globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return <div className={`${jakarta.variable} font-sans antialiased`}>{children}</div>;
}
