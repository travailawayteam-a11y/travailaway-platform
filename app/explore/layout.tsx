import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Explore volunteer and cultural exchange opportunities | Travailaway",
  description:
    "Browse hosts and opportunities around the world: farms, guesthouses, hostels and community projects that welcome travellers for a stay in exchange for a few hours of help.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
