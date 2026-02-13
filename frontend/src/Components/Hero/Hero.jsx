import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import Button from "../UI/Button";
import { heroStats } from "../../data/mockData";
import { formatCurrency } from "../../utils/format";

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-sand/70 blur-3xl" />
        <div className="absolute -right-20 top-24 h-80 w-80 rounded-full bg-clay/30 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div className="flex flex-col gap-6">
          <p className="text-xs uppercase tracking-[0.35em] text-sage">
            New season studio edit
          </p>
          <h1 className="font-display text-4xl leading-tight text-ink md:text-6xl">
            Clean silhouettes for everyday elevation.
          </h1>
          <p className="text-base text-ink/70 md:text-lg">
            Build a modern wardrobe with breathable fabrics, relaxed tailoring,
            and soft tones that transition from work to weekend.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button>Shop new arrivals</Button>
            <Button variant="outline">
              <span className="inline-flex items-center gap-2">
                Explore lookbook
                <FiArrowUpRight />
              </span>
            </Button>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-4 rounded-3xl bg-white/70 p-5 shadow-soft">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <p className="text-lg font-semibold text-ink">{stat.value}</p>
                <p className="text-xs text-ink/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -bottom-8 -left-6 h-32 w-32 rounded-3xl bg-ink/90 p-4 text-canvas shadow-soft">
            <p className="text-xs uppercase tracking-[0.3em] text-sand">Studio pick</p>
            <p className="mt-2 text-sm">Sandstone tote</p>
            <p className="mt-1 text-lg font-semibold">
              {formatCurrency(5600)}
            </p>
          </div>
          <div className="overflow-hidden rounded-[2.5rem] bg-ink">
            <img
              src="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=900&q=80"
              alt="Editorial look"
              className="h-[520px] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
