import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about PrimeTech Hub - your trusted source for certified laptops and electronics.",
};

const values = [
  {
    title: "Certified Testing",
    description: "Every device passes our rigorous 15-point inspection before it reaches you.",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  },
  {
    title: "Warranty Included",
    description: "6 to 12 months warranty on every product. We stand behind what we sell.",
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Honest Pricing",
    description: "Transparent condition grading and competitive prices. No hidden fees, no surprises.",
    icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Dedicated Support",
    description: "Reach us anytime via WhatsApp. Real humans, real help, real fast.",
    icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
  },
];

const processSteps = [
  { step: "01", title: "Source", description: "We source from trusted enterprise suppliers" },
  { step: "02", title: "Test", description: "15-point inspection and diagnostic testing" },
  { step: "03", title: "Certify", description: "Grade and certify each device (New/A/B/C)" },
  { step: "04", title: "Sell", description: "List with honest descriptions and fair prices" },
  { step: "05", title: "Support", description: "Warranty & WhatsApp support post-purchase" },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[300px] md:h-[400px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=600&fit=crop"
          alt="PrimeTech Hub workspace"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white">About PrimeTech Hub</h1>
            <p className="text-white/70 mt-3 max-w-xl mx-auto">
              Bringing quality, trust, and affordability to the laptop market.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-4">Our Story</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              PrimeTech Hub was born out of a simple observation: quality laptops shouldn&apos;t
              cost a fortune. We saw professionals, students, and businesses struggling to find
              reliable devices at reasonable prices.
            </p>
            <p className="text-text-secondary leading-relaxed mb-4">
              So we built a different kind of tech store. One where every device is thoroughly
              tested, honestly graded, and backed by a real warranty. Where you can trust what
              you&apos;re buying, and get expert support when you need it.
            </p>
            <p className="text-text-secondary leading-relaxed">
              Today, we serve thousands of happy customers across the country, from individual
              students to enterprise clients ordering in bulk. And we&apos;re just getting started.
            </p>
          </div>
          <div className="relative aspect-[4/3] rounded-card overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=450&fit=crop"
              alt="Team working on laptops"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-text-primary text-center mb-12">
            Why Choose PrimeTech Hub?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((item) => (
              <div
                key={item.title}
                className="text-center p-6 rounded-card border border-border hover:border-primary/30 hover:shadow-card transition-all"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                  </svg>
                </div>
                <h3 className="font-bold text-text-primary mb-2">{item.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-text-primary text-center mb-12">Our Process</h2>
        <div className="flex flex-col md:flex-row gap-4 md:gap-0">
          {processSteps.map((item, index) => (
            <div key={item.step} className="flex-1 flex flex-col items-center text-center relative">
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm mb-3">
                {item.step}
              </div>
              <h3 className="font-bold text-text-primary mb-1">{item.title}</h3>
              <p className="text-text-muted text-xs max-w-[160px]">{item.description}</p>
              {index < processSteps.length - 1 && (
                <div className="hidden md:block absolute top-6 left-[60%] w-[80%] h-0.5 bg-border" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to find your perfect laptop?
          </h2>
          <p className="text-white/60 mb-8 max-w-lg mx-auto">
            Browse our collection of certified laptops or take our quick quiz to find your match.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="primary" size="lg" href="/shop" className="bg-white text-primary hover:bg-white/90">
              Shop Now
            </Button>
            <Button variant="outline" size="lg" href="/laptop-finder" className="border-white text-white hover:bg-white/10">
              Take the Quiz
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
