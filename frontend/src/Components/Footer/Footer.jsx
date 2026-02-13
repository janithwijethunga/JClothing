import React from "react";
import { footerLinks } from "../../data/mockData";

function Footer() {
  return (
    <footer className="mt-24 bg-ink text-canvas">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 md:flex-row md:justify-between">
        <div className="max-w-sm">
          <p className="text-xs uppercase tracking-[0.3em] text-sand">JClothing</p>
          <h3 className="mt-4 font-display text-2xl">Refined everyday essentials.</h3>
          <p className="mt-3 text-sm text-canvas/70">
            Elevated staples designed for repeat wear and effortless styling.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {footerLinks.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <p className="text-sm font-semibold text-canvas">{group.title}</p>
              <ul className="flex flex-col gap-2 text-sm text-canvas/70">
                {group.links.map((item) => (
                  <li key={item} className="hover:text-canvas">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-canvas/10 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 text-xs text-canvas/60 sm:flex-row">
          <p>2026 JClothing. All rights reserved.</p>
          <p>Privacy Policy · Terms · Accessibility</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
