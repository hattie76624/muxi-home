import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    /* use svh so the iOS address bar doesn't cut off the hero */
    <section className="relative w-full h-[100svh] min-h-[560px] max-h-[900px] flex items-end overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.png"
          alt="Family relaxing on a comfortable sofa"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* On mobile: darken from bottom; on desktop: darken from left */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10 sm:bg-gradient-to-r sm:from-black/60 sm:via-black/25 sm:to-transparent" />
      </div>

      {/* Content — bottom-aligned on mobile, vertically centered on sm+ */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-20 lg:pb-28 flex justify-center">
        <div className="w-full max-w-2xl text-center">
          <h1 className="text-white/80 text-[26px] leading-relaxed mb-7 sm:mb-4">
            Warm minimal furniture designed for comfort, simplicity, and everyday living.
          </h1>
          <Link
            href="#explore"
            className="inline-block bg-[#1B3B66] hover:bg-transparent border border-[#1B3B66] text-white hover:text-[#1B3B66] px-7 sm:px-8 py-3 sm:py-3.5 text-xs sm:text-sm tracking-widest uppercase transition-colors duration-300 rounded-[50px]"
          >
            Shop Now
          </Link>
        </div>
      </div>

      {/* Scroll hint — hidden on very small heights */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden sm:flex flex-col items-center gap-2 animate-bounce cursor-pointer"
        aria-label="Scroll to next section"
      >
        <span className="text-white/50 text-xs tracking-widest uppercase">
          Scroll
        </span>
        <svg className="w-4 h-4 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </a>
    </section>
  );
}
