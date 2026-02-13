import React from "react";

function SectionHeading({ eyebrow, title, subtitle, align = "left" }) {
  const alignment = align === "center" ? "text-center items-center" : "text-left";

  return (
    <div className={`flex flex-col gap-3 ${alignment}`}>
      {eyebrow ? (
        <span className="text-xs uppercase tracking-[0.3em] text-sage">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="font-display text-3xl md:text-4xl text-ink">{title}</h2>
      {subtitle ? <p className="text-ink/70 max-w-2xl">{subtitle}</p> : null}
    </div>
  );
}

export default SectionHeading;
