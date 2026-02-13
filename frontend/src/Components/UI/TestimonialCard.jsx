import React from "react";

function TestimonialCard({ testimonial }) {
  return (
    <div className="flex h-full flex-col gap-6 rounded-3xl bg-white p-6 shadow-soft">
      <p className="text-sm leading-relaxed text-ink/80">“{testimonial.quote}”</p>
      <div className="flex items-center gap-3">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="h-12 w-12 rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-semibold text-ink">{testimonial.name}</p>
          <p className="text-xs text-ink/60">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}

export default TestimonialCard;
