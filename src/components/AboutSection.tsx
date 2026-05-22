import Image from "next/image";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section id="about" className="w-full bg-white py-14 sm:py-20 lg:py-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text */}
          <div>
            <p className="text-[#1B2B4B] text-xs tracking-[0.3em] uppercase mb-5">
              Our Story
            </p>
            <h2 className="text-[#2C2C2C] text-2xl sm:text-3xl md:text-4xl leading-snug mb-6">
              At Muxi, we believe a home is more than a space — it&apos;s a
              reflection of how you live.
            </h2>
            <div className="space-y-4 text-[#6B6B6B] text-base leading-relaxed font-light">
              <p>
                Inspired by modern lifestyles and timeless aesthetics, Muxi creates furniture that brings comfort, warmth, and balance into every home. We focus on pieces that are thoughtfully designed, beautifully crafted, and made to live with for years to come.
“Muxi is where comfort, simplicity, and craftsmanship come together.”
              </p>
              <p>
               From sofas and dining tables to storage pieces and living essentials, every collection is designed with intention. We combine clean silhouettes, refined materials, and practical functionality to create furniture that feels both modern and inviting. Because every home has its own personality, we believe furniture should adapt naturally to the way you live—bringing beauty, comfort, and harmony into your space.
              </p>
            </div>
            <Link
              href="#explore"
              className="inline-block mt-10 bg-[#1B3B66] hover:bg-transparent border border-[#1B3B66] text-white hover:text-[#1B3B66] px-8 py-3 text-xs tracking-widest uppercase transition-colors duration-300 rounded-[50px]"
            >
              Explore
            </Link>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative aspect-square sm:aspect-[4/5] w-full overflow-hidden">
              <Image
                src="/images/about.png"
                alt="Person relaxing in an armchair"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Decorative offset border */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#1B2B4B]/20 -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
