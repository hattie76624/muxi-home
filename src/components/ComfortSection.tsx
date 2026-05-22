import Image from "next/image";
import Link from "next/link";

export default function ComfortSection() {
  return (
    <section className="w-full bg-white overflow-hidden py-14 sm:py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 lg:min-h-[560px]">

        {/* Image — left column, full bleed */}
        <div className="relative w-full min-h-[300px] sm:min-h-[420px] lg:min-h-full">
          <Image
            src="/images/sofa.png"
            alt="A plush modular sofa in a warm living room"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        {/* Text — right column */}
        <div className="flex items-center bg-white px-6 sm:px-10 md:px-14 lg:px-16 py-12 sm:py-16 lg:py-20">
          <div className="w-full max-w-md">
            <h2 className="text-[#2C2C2C] text-2xl sm:text-3xl md:text-[34px] leading-snug mb-5 sm:mb-6">
              Comfort Designed for Everyday Living.
            </h2>
            <div className="space-y-3 text-[#6B6B6B] text-sm sm:text-base leading-relaxed font-light mb-10">
              <p>
                Our seating collection is built around the simple idea that
                comfort and beauty are not opposites. Deep cushions, durable
                upholstery, and thoughtful proportions come together to create
                pieces you will want to live with for years.
              </p>
              <p>
                Available in a range of natural fabrics and finishes — each one
                selected to bring warmth and texture to your home.
              </p>
            </div>
            <Link
              href="#explore"
              className="inline-block bg-[#1B3B66] hover:bg-transparent border border-[#1B3B66] text-white hover:text-[#1B3B66] px-8 py-3 text-xs tracking-widest uppercase transition-colors duration-300 rounded-[50px]"
            >
              Explore
            </Link>
          </div>
        </div>

      </div>
      </div>
    </section>
  );
}
