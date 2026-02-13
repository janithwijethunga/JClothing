import React, { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { FiHeart, FiStar, FiTruck } from "react-icons/fi";
import SectionHeading from "../Components/UI/SectionHeading";
import Button from "../Components/UI/Button";
import ProductCard from "../Components/UI/ProductCard";
import { products } from "../data/mockData";
import { formatCurrency } from "../utils/format";

const sizes = ["XS", "S", "M", "L", "XL"];

function Product() {
  const { productId } = useParams();
  const product = useMemo(
    () => products.find((item) => item.id === productId) || products[0],
    [productId]
  );
  const [activeSize, setActiveSize] = useState("M");

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-12 md:grid-cols-2">
        <div className="grid gap-4">
          <img
            src={product.image}
            alt={product.name}
            className="h-[520px] w-full rounded-[2.5rem] object-cover"
          />
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3].map((index) => (
              <img
                key={index}
                src={product.image}
                alt={`${product.name} ${index}`}
                className="h-28 w-full rounded-2xl object-cover"
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-sage">
              {product.category}
            </p>
            <h1 className="mt-3 font-display text-4xl text-ink">
              {product.name}
            </h1>
            <p className="mt-2 text-lg font-semibold text-ink">
              {formatCurrency(product.price)}
            </p>
            <div className="mt-3 flex items-center gap-2 text-sm text-ink/70">
              <FiStar className="text-clay" />
              <span>4.8</span>
              <span className="text-ink/40">·</span>
              <span>120 reviews</span>
            </div>
          </div>
          <p className="text-sm text-ink/70">
            Soft structure with a brushed finish. Designed for repeat wear with
            breathable fibers and easy layering.
          </p>
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-ink">Select size</p>
            <div className="flex flex-wrap gap-3">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setActiveSize(size)}
                  className={`h-10 w-12 rounded-full border text-sm font-semibold transition ${
                    activeSize === size
                      ? "border-ink bg-ink text-canvas"
                      : "border-ink/15 text-ink hover:border-ink/40"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button className="px-8">Add to bag</Button>
            <Button variant="outline" className="px-8">
              <span className="inline-flex items-center gap-2">
                <FiHeart />
                Save for later
              </span>
            </Button>
          </div>
          <div className="flex items-center gap-2 rounded-3xl bg-white px-4 py-3 text-sm text-ink/70 shadow-soft">
            <FiTruck />
            <span>Island-wide delivery in 2-4 days.</span>
          </div>
          <div className="grid gap-4 rounded-3xl bg-drift p-6">
            <div>
              <p className="text-sm font-semibold text-ink">Details</p>
              <p className="text-xs text-ink/60">
                100% organic cotton · Relaxed fit · Made in small batches
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">Care</p>
              <p className="text-xs text-ink/60">
                Cold wash · Lay flat to dry · Warm iron as needed
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-20">
        <SectionHeading
          eyebrow="Style with"
          title="Complete the look"
          subtitle="Pair it with relaxed staples from the same edit."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Product;
