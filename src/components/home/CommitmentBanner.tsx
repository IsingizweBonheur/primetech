import Image from "next/image";

export function CommitmentBanner() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative h-[300px] md:h-[400px]">
        <Image
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=600&fit=crop"
          alt="Modern tech workspace"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/65" />
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center max-w-3xl px-4">
          <p className="text-white text-lg md:text-xl leading-relaxed">
            Discover our commitment to{" "}
            <strong className="font-semibold">quality testing</strong>, rigorous
            inspection, and <em className="italic">trusted sourcing</em> partnerships —
            all crafted to bring you reliable devices at{" "}
            <strong className="font-semibold">honest prices</strong>.
          </p>
        </div>
      </div>
    </section>
  );
}
