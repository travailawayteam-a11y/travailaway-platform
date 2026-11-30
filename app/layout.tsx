import type { Metadata } from "next";
import "./globals.css";
import LanguageSwitcher from "@/components/language-switcher";
import ReferralTracker from "@/components/referral-tracker";

export const metadata: Metadata = {
  // The one official address of the site. Every page gets its own canonical
  // link built from this address and the page's own path.
  metadataBase: new URL("https://www.travailaway.info"),
  alternates: { canonical: "./" },
  title: "Travailaway | Travel. Connect. Experience.",
  description:
    "Discover meaningful cultural exchange opportunities and connect with hosts around the world. By Molongi Investments Company SMC Limited.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
        <ReferralTracker />
        <LanguageSwitcher />
      </body>
    </html>
  );
}
