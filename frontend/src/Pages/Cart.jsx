import React, { useMemo, useState } from "react";
import { FiMinus, FiPlus } from "react-icons/fi";
import Button from "../Components/UI/Button";
import SectionHeading from "../Components/UI/SectionHeading";
import { products } from "../data/mockData";
import { formatCurrency } from "../utils/format";

const initialItems = [
  { ...products[0], quantity: 1 },
  { ...products[2], quantity: 2 },
];

function Cart() {
  const [items, setItems] = useState(initialItems);

  const updateQuantity = (id, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(1, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const shipping = 450;
  const tax = 320;
  const total = subtotal + shipping + tax;

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        eyebrow="Your bag"
        title="Shopping cart"
        subtitle="Review your picks before checkout."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="flex flex-col gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-soft sm:flex-row sm:items-center"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-28 w-28 rounded-2xl object-cover"
              />
              <div className="flex-1">
                <p className="text-xs uppercase tracking-[0.2em] text-sage">
                  {item.category}
                </p>
                <h3 className="text-lg font-semibold text-ink">{item.name}</h3>
                <p className="text-sm text-ink/60">Size M · Clay</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => updateQuantity(item.id, -1)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/10 text-lg"
                >
                  <FiMinus />
                </button>
                <span className="text-sm font-semibold text-ink">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.id, 1)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/10 text-lg"
                >
                  <FiPlus />
                </button>
              </div>
              <p className="text-sm font-semibold text-ink">
                {formatCurrency(item.price * item.quantity)}
              </p>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-3xl bg-ink p-6 text-canvas shadow-soft">
          <h3 className="font-display text-2xl">Order summary</h3>
          <div className="mt-6 flex flex-col gap-3 text-sm text-canvas/70">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Shipping</span>
              <span>{formatCurrency(shipping)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Estimated tax</span>
              <span>{formatCurrency(tax)}</span>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between text-lg font-semibold">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
          <Button variant="light" className="mt-6 w-full">
            Checkout
          </Button>
          <p className="mt-4 text-xs text-canvas/60">
            Free returns within 14 days on all full-price items.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Cart;
