import type { ReactNode } from "react";
import { NavBar } from "./components/NavBar";
import "./globals.css";

export const metadata = { title: "Library" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        <main>{children}</main>
      </body>
    </html>
  );
}
