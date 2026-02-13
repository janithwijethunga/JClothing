import React from "react";
import SectionHeading from "../Components/UI/SectionHeading";
import ProductCard from "../Components/UI/ProductCard";
import Button from "../Components/UI/Button";
import { products } from "../data/mockData";

const categoryMeta = {
  men: {
    title: "Modern menswear",
    description: "Relaxed tailoring and neutral layers built to last.",
  },
  women: {
    title: "Refined womenswear",
    description: "Fluid shapes with a soft, intentional palette.",
  },
  kid: {
    title: "Kids essentials",
    description: "Durable comfort for play, school, and weekends.",
  },
};

function Shopcategory({ category = "men" }) {
  const meta = categoryMeta[category] || categoryMeta.men;
  const filtered = products.filter((product) => product.category === category);

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Category"
          title={meta.title}
          subtitle={meta.description}
        />
        <Button variant="outline" className="h-10 px-5 text-xs">
          Filter options
        </Button>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Shopcategory;
