import Link from "next/link";

const collections = [
  { label: "Sofa", href: "#" },
  { label: "Table", href: "#" },
  { label: "Chairs", href: "#" },
  { label: "Storage", href: "#" },
  { label: "Bedroom", href: "#" },
];

const information = [
  { label: "Brand Story", href: "#" },
  { label: "Visit Our Showroom", href: "#" },
  { label: "Warranty", href: "#" },
  { label: "Shipping & Delivery", href: "#" },
  { label: "Sale Items Terms & Conditions", href: "#" },
];

const followus = [
  { label: "Facebook", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "TikTok", href: "#" },
  { label: "Youtube", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1B2B4B] text-white pt-12 sm:pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 mb-12 sm:mb-16">
          {/* Brand column — spans full width on xs, single col on sm+ */}
          <div className="col-span-2 md:col-span-1">
            <span
              className="text-white text-2xl tracking-[0.25em] uppercase block mb-4"
            >
              MUXI
            </span>
            <p
              className="text-white/60 text-sm leading-relaxed max-w-xs"
            >
              A home is more than a space — it&apos;s a reflection of how you live.
              <br />
              <span className="text-white/40 text-xs mt-2 block">www.muxihome.com</span>
            </p>
          </div>

          {/* Collections */}
          <div>
            <h4
              className="text-white text-xs tracking-[0.25em] uppercase mb-5"
            >
              Collections
            </h4>
            <ul className="space-y-3">
              {collections.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-white/60 hover:text-white text-sm transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4
              className="text-white text-xs tracking-[0.25em] uppercase mb-5"
            >
              Information
            </h4>
            <ul className="space-y-3">
              {information.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-white/60 hover:text-white text-sm transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h4
              className="text-white text-xs tracking-[0.25em] uppercase mb-5"
            >
              Follow Us
            </h4>
            <ul className="space-y-3">
              {followus.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-white/60 hover:text-white text-sm transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p
            className="text-white/40 text-xs"
          >
            © {new Date().getFullYear()} Muxi. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {["Privacy Policy", "Terms of Service", "Accessibility"].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-white/40 hover:text-white/70 text-xs transition-colors duration-200"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
