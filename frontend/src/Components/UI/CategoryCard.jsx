import React from "react";
import { Link } from "react-router-dom";

function CategoryCard({ category, link }) {
  return (
    <Link
      to={link}
      className="group relative flex h-64 flex-col justify-end overflow-hidden rounded-3xl bg-ink"
    >
      <img
        src={category.image}
        alt={category.label}
        className="absolute inset-0 h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105"
      />
      <div className="relative z-10 bg-gradient-to-t from-ink/80 via-ink/40 to-transparent p-6">
        <h3 className="text-xl font-semibold text-white">{category.label}</h3>
        <p className="text-sm text-white/80">{category.description}</p>
      </div>
    </Link>
  );
}

export default CategoryCard;
