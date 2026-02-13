import React from "react";

const baseStyles =
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";

const variants = {
  primary:
    "bg-ink text-canvas hover:bg-ink/90 focus:ring-ink/40 focus:ring-offset-canvas",
  outline:
    "border border-ink/20 text-ink hover:border-ink/40 hover:bg-ink/5 focus:ring-ink/30 focus:ring-offset-canvas",
  ghost:
    "text-ink hover:bg-ink/5 focus:ring-ink/20 focus:ring-offset-canvas",
  light:
    "bg-canvas text-ink hover:bg-white focus:ring-ink/20 focus:ring-offset-canvas",
};

function Button({ children, variant = "primary", className = "", ...props }) {
  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

export default Button;
