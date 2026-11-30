import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Our mission | Travailaway",
  description:
    "Travailaway brings people, cultures and communities closer together through meaningful travel and cultural exchange.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
