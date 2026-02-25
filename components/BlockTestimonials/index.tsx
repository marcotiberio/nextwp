import type { BlockTestimonialsData } from "@/lib/wordpress/types";

export function BlockTestimonials({
  heading,
  testimonials,
}: BlockTestimonialsData) {
  return (
    <section className="bg-gray-100 py-lg">
      <div className="container-default">
        {heading && <h2 className="mb-md text-center">{heading}</h2>}
        <div className="grid grid-cols-1 gap-sm tablet:grid-cols-2 desktop:grid-cols-3">
          {testimonials.map((item, i) => (
            <blockquote
              key={i}
              className="rounded-container bg-white p-sm"
            >
              <p className="text-lg italic text-gray-700">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-xs">
                <cite className="not-italic font-bold">{item.author}</cite>
                {item.role && (
                  <p className="text-sm text-gray-500">{item.role}</p>
                )}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
