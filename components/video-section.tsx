import Link from "next/link";

// A short silent travel video that loops, shown on the home page.
export default function VideoSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-20 md:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-slate-900">
        <video
          className="h-[360px] w-full object-cover md:h-[520px]"
          src="/videos/travel-montage%20(1).mp4"
          poster="/videos/poster%20(1).jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Scenes from places around the world"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-10">
          <h2 className="text-3xl font-extrabold md:text-5xl">
            Travel differently
          </h2>
          <p className="mt-3 max-w-xl text-base text-white/90 md:text-lg">
            Stay with welcoming hosts, share what you know and see the world
            through local life.
          </p>
          <Link
            href="/explore"
            className="mt-5 inline-block rounded-full bg-emerald-500 px-7 py-3 font-bold text-slate-900 hover:bg-emerald-400"
          >
            Find a host
          </Link>
        </div>
      </div>
    </section>
  );
}
