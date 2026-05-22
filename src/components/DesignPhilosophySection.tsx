import Image from "next/image";

const pillars = [
  {
    title: "Quiet Comfort",
    description:
      "Designs that invite you to slow down — soft materials, gentle forms, and proportions scaled for real living.",
    img: "/images/design-p-01.png",
    alt: "A soft, plush sofa in neutral tones",
  },
  {
    title: "Timeless Simplicity",
    description:
      "We strip away the excess to reveal the essential — pieces that remain beautiful season after season.",
    img: "/images/design-p-02.png",
    alt: "Minimalist furniture arrangement",
  },
  {
    title: "Everyday Living",
    description:
      "Every detail is considered for the way life actually unfolds — meals, rest, work, and everything in between.",
    img: "/images/design-p-03.png",
    alt: "A family dining table set for a meal",
  },
  {
    title: "Crafted for You",
    description:
      "Quality materials and honest craftsmanship, built to become a lasting part of your home and your story.",
    img: "/images/design-p-04.png",
    alt: "Close-up of wood grain furniture detail",
  },
];

export default function DesignPhilosophySection() {
  return (
    <section className="w-full bg-[#EEEEEE] py-14 sm:py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="text-center mb-14">
          <p
            className="text-[#1B2B4B] text-xs tracking-[0.3em] uppercase mb-3"
          >
            What We Stand For
          </p>
          <h2
            className="text-[#2C2C2C] text-2xl sm:text-3xl md:text-4xl"
          >
            Design Philosophy
          </h2>
        </div>

        {/* 4-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="group text-center">
              {/* Image */}
              <div className="relative aspect-square w-full overflow-hidden mb-5">
                <Image
                  src={pillar.img}
                  alt={pillar.alt}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <h3
                className="text-[#2C2C2C] text-lg mb-2"
              >
                {pillar.title}
              </h3>
              <p
                className="text-[#6B6B6B] text-sm leading-relaxed"
              >
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
