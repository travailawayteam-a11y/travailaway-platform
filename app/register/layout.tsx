import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Create your free account | Travailaway",
  description:
    "Join Travailaway as a traveller or a host. Create a free profile and start connecting with people around the world.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
