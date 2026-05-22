import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    label: "Dining Chairs",
    href: "#",
    img: "/images/explore-01.png",
    alt: "Wooden dining table and chairs",
  },
  {
    label: "Dining Bench and Stool",
    href: "#",
    img: "/images/explore-02.png",
    alt: "Comfortable sofa in a living room",
  },
  {
    label: "TV Console",
    href: "#",
    img: "/images/explore-03.png",
    alt: "Modern TV console unit",
  },
  {
    label: "Coffee Table",
    href: "#",
    img: "/images/explore-04.png",
    alt: "Wooden coffee table in living room",
  },
];

export default function ExploreFurnitureSection() {
  return (
    <section id="explore" className="w-full bg-[#EEEEEE] py-14 sm:py-20 lg:py-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="text-center mb-8 sm:mb-12">
          <p
            className="text-[#1B2B4B] text-xs tracking-[0.3em] uppercase mb-3"
          >
            Browse by Category
          </p>
          <h2
            className="text-[#2C2C2C] text-2xl sm:text-3xl md:text-4xl"
          >
            Explore Furniture
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 md:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.label}
              href={cat.href}
              className="group block overflow-hidden"
            >
              {/* Image */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EEEEEE]">
                <Image
                  src={cat.img}
                  alt={cat.alt}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
              </div>
              {/* Label */}
              <div className="pt-3 sm:pt-4 pb-2">
                <h3
                  className="text-[#2C2C2C] text-xs sm:text-sm md:text-base group-hover:text-[#1B2B4B] transition-colors duration-200 leading-snug"
                >
                  {cat.label}
                </h3>
                {/* Always visible on mobile (touch), hover-reveal on desktop */}
                <span
                  className="text-[#1B2B4B] text-xs tracking-widest uppercase mt-1 inline-flex items-center gap-1 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200"
                >
                  Shop
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
