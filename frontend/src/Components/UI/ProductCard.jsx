import React from "react";
import { Link } from "react-router-dom";
import Button from "./Button";
import { formatCurrency } from "../../utils/format";

function ProductCard({ product }) {
  return (
    <div className="group overflow-hidden rounded-3xl bg-white shadow-soft">
      <div className="relative h-72 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {product.tag ? (
          <span className="absolute left-4 top-4 rounded-full bg-canvas/90 px-3 py-1 text-xs font-semibold text-ink">
            {product.tag}
          </span>
        ) : null}
      </div>
      <div className="flex flex-col gap-3 p-6">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-sage">
            {product.category}
          </p>
          <h3 className="text-lg font-semibold text-ink">{product.name}</h3>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-lg font-semibold text-ink">
            {formatCurrency(product.price)}
          </p>
          <Link to={`/product/${product.id}`}>
            <Button variant="outline" className="px-4 py-2 text-xs">
              View
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
