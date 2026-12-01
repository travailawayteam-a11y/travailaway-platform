import type { ReactNode } from "react";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import PageBanner from "@/components/page-banner";

type Props = {
  kicker: string;
  title: string;
  intro: string;
  children: ReactNode;
};

const IMG = "?auto=format&fit=crop&w=1600&q=70";
const U = "https://images.unsplash.com/";

type Banner = { image: string; message: string; subtitle: string };

// Each tool gets its own photo, chosen by the page title.
// All photos are free under the Unsplash License.
const BANNERS: Record<string, Banner> = {
  "My trip": {
    image: U + "photo-1646303297330-17073f7823c3" + IMG,
    message: "Your next adventure starts here.",
    subtitle: "Plan it, count down to it, and remember it.",
  },
  "Time zone planner": {
    image: U + "photo-1639992309590-82a5aadafc48" + IMG,
    message: "Connect across the world.",
    subtitle: "Find a time that works for you and your host.",
  },
  "Travel journal": {
    image: U + "photo-1558478551-aca3709bb312" + IMG,
    message: "Remember every moment.",
    subtitle: "Write a few lines about each day.",
  },
  "Packing list for volunteering abroad": {
    image: U + "photo-1710031407576-135a680d6e10" + IMG,
    message: "Pack light. Travel far.",
    subtitle: "Everything you need for a stay with a host.",
  },
  "Currency converter": {
    image: U + "photo-1758551737979-561178bb5588" + IMG,
    message: "Know what it costs.",
    subtitle: "Latest reference rates for 35+ currencies.",
  },
};

const DEFAULT_BANNER: Banner = {
  image: U + "photo-1530047139082-5435ca3c4614" + IMG,
  message: "Plan it. Pack it. Go.",
  subtitle: "Free tools for your next adventure",
};

// Shared page layout for our free travel tools.
export default function ToolShell({ kicker, title, intro, children }: Props) {
  const banner = BANNERS[title] ?? DEFAULT_BANNER;

  return (
    <main className="min-h-screen bg-white text-slate-800">
      <SiteHeader />

      <PageBanner
        image={banner.image}
        message={banner.message}
        subtitle={banner.subtitle}
      />

      <section className="mx-auto max-w-3xl px-5 py-12 md:py-16">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#176b50]">
          {kicker}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#17231f] sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 text-lg leading-8 text-gray-600">{intro}</p>

        {children}

        <div className="mt-12 rounded-2xl bg-[#eaf4ef] p-6">
          <h2 className="text-xl font-bold text-[#104c3a]">
            Ready to find your host?
          </h2>
          <p className="mt-2 leading-7 text-[#104c3a]">
            Browse welcoming hosts and start a conversation. It is free to
            create a profile.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/explore"
              className="rounded-full bg-emerald-700 px-6 py-3 font-bold text-white hover:bg-emerald-800"
            >
              Explore hosts
            </Link>
            <Link
              href="/tools"
              className="rounded-full border border-emerald-700 px-6 py-3 font-bold text-emerald-800 hover:bg-white"
            >
              More free tools
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
