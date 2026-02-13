import React, { useState } from "react";
import { FiFeather, FiLayers, FiDroplet } from "react-icons/fi";
import Hero from "../Components/Hero/Hero";
import SectionHeading from "../Components/UI/SectionHeading";
import CategoryCard from "../Components/UI/CategoryCard";
import ProductCard from "../Components/UI/ProductCard";
import FeatureCard from "../Components/UI/FeatureCard";
import TestimonialCard from "../Components/UI/TestimonialCard";
import NewsletterForm from "../Components/UI/NewsletterForm";
import Button from "../Components/UI/Button";
import { categories, features, products, testimonials } from "../data/mockData";

const filters = ["all", "men", "women", "kid", "accessories"];

function ShopPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProducts =
    activeFilter === "all"
      ? products
      : products.filter((product) => product.category === activeFilter);

  return (
    <div>
      <Hero />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading
          eyebrow="Curated"
          title="Shop by intent"
          subtitle="Refined capsules for every routine, styled with a calm, modern palette."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              link={`/${category.id === "kid" ? "kids" : `${category.id}s`}`}
            />
          ))}
        </div>
      </section>

      <section className="bg-drift py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="New drops"
              title="Featured essentials"
              subtitle="Build a capsule that works harder with elevated basics and soft texture."
            />
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <Button
                  key={filter}
                  variant={activeFilter === filter ? "primary" : "outline"}
                  className="h-9 px-4 text-xs"
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </Button>
              ))}
            </div>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => {
            const icons = [
              <FiLayers key="layers" />,
              <FiDroplet key="droplet" />,
              <FiFeather key="feather" />,
            ];

            return (
              <FeatureCard
                key={feature.title}
                {...feature}
                icon={icons[index % icons.length]}
              />
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div className="rounded-[2.5rem] bg-ink text-canvas p-10 shadow-soft">
            <p className="text-xs uppercase tracking-[0.3em] text-sand">Studio note</p>
            <h3 className="mt-4 font-display text-3xl">
              The quiet luxury of everyday dressing.
            </h3>
            <p className="mt-4 text-sm text-canvas/70">
              Each drop is built around tactile fabrics and wearable shapes,
              designed to layer without effort.
            </p>
            <Button variant="light" className="mt-6">
              Discover the edit
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=80"
              alt="Lookbook"
              className="h-64 w-full rounded-3xl object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1469395446868-fb6a048d5ca3?auto=format&fit=crop&w=700&q=80"
              alt="Lookbook detail"
              className="h-64 w-full rounded-3xl object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=700&q=80"
              alt="Fabric detail"
              className="h-48 w-full rounded-3xl object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=700&q=80"
              alt="Accessories"
              className="h-48 w-full rounded-3xl object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-drift py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Community"
            title="Loved by modern minimalists"
            subtitle="A few words from customers building their capsule wardrobe."
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.name}
                testimonial={testimonial}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-8 rounded-[2.5rem] bg-white p-10 shadow-soft md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div>
            <SectionHeading
              eyebrow="Newsletter"
              title="Get early access to new drops"
              subtitle="Join for styling notes, exclusive edits, and member-only previews."
            />
          </div>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}

export default ShopPage;
