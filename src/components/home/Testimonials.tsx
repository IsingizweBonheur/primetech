import Image from "next/image";
import { testimonials } from "@/lib/data/testimonials";
import { StarRating } from "@/components/ui/StarRating";

export function Testimonials() {
  // Calculate aggregate stats
  const avgRating = (
    testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length
  ).toFixed(1);
  const totalReviews = "25,000+";

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      {/* Stats Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12 mb-10">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl md:text-5xl font-bold text-primary">{avgRating}</span>
            <span className="text-text-muted text-sm">/5</span>
          </div>
          <StarRating rating={Number(avgRating)} size="md" className="mt-1" />
        </div>
        <div>
          <p className="text-sm text-text-muted">
            More than <span className="font-semibold text-text-primary">{totalReviews}</span>
          </p>
          <p className="text-sm text-text-muted">
            5-Star Reviews for Our Award-Winning Products
          </p>
        </div>
        <div className="flex gap-6 md:ml-auto">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary rounded-full" />
            <span className="text-xs text-text-muted">Certified devices</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-text-muted rounded-full" />
            <span className="text-xs text-text-muted">Verified reviews</span>
          </div>
        </div>
      </div>

      {/* Testimonial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.slice(0, 3).map((testimonial) => (
          <div
            key={testimonial.id}
            className="bg-white rounded-card shadow-card p-6 hover:shadow-card-hover transition-shadow"
          >
            <div className="text-3xl text-primary/20 mb-3">&ldquo;</div>
            <p className="text-text-secondary text-sm leading-relaxed mb-6">
              {testimonial.text}
            </p>
            <div className="flex items-center gap-3 pt-4 border-t border-border">
              <div className="w-10 h-10 rounded-full overflow-hidden relative flex-shrink-0">
                <Image
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">{testimonial.name}</p>
                <p className="text-xs text-primary">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
