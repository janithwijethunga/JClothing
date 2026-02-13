import React from "react";

function FeatureCard({ title, description, icon }) {
  return (
    <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft">
      {icon ? (
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-drift text-ink">
          {icon}
        </div>
      ) : null}
      <h3 className="font-display text-xl text-ink">{title}</h3>
      <p className="mt-2 text-sm text-ink/70">{description}</p>
    </div>
  );
}

export default FeatureCard;
