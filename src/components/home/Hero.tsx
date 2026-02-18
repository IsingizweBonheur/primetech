import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative h-[500px] sm:h-[600px] md:h-[700px] overflow-hidden">
      {/* Background Image */}
      <Image
        src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1920&h=800&fit=crop"
        alt="Premium laptops and electronics workspace"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
        <p className="text-white/60 text-sm uppercase tracking-[0.2em] font-medium mb-4">
          Premium Electronics
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-bold leading-[1.1]">
          Certified{" "}
          <span className="italic font-light">Laptops</span> for
          <br className="hidden sm:block" /> a smarter workspace
        </h1>

        <p className="text-white/60 mt-4 md:mt-6 max-w-xl text-sm md:text-base leading-relaxed">
          Every device tested, verified, and backed by warranty. From business powerhouses
          to gaming beasts — find your perfect match at the right price.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 mt-6 md:mt-8">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-white text-black font-medium px-6 py-3 rounded-button hover:bg-white/90 transition-colors w-fit"
          >
            Shop now
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <Link
            href="/laptop-finder"
            className="inline-flex items-center gap-2 border-2 border-white/30 text-white font-medium px-6 py-3 rounded-button hover:bg-white/10 transition-colors w-fit"
          >
            Find your laptop
          </Link>
        </div>

        {/* Floating badges */}
        <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 right-8 lg:right-16 flex-col gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-4 text-center border border-white/10">
            <p className="text-xs text-white/60">Tested.</p>
            <p className="text-xs text-white/60">Certified.</p>
            <p className="text-xs text-white font-medium">Guaranteed.</p>
          </div>
        </div>
      </div>

      {/* Stats Badge */}
      <div className="absolute bottom-8 right-8 md:bottom-12 md:right-16 w-24 h-24 md:w-28 md:h-28 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 flex flex-col items-center justify-center">
        <span className="text-3xl md:text-4xl font-bold text-white">96%</span>
        <span className="text-[10px] md:text-xs text-white/60 text-center leading-tight">
          Customer
          <br />
          satisfaction
        </span>
      </div>
    </section>
  );
}
