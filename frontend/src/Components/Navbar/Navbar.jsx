import React from "react";
import { Link, NavLink } from "react-router-dom";
import { FiSearch, FiShoppingBag, FiUser } from "react-icons/fi";
import Button from "../UI/Button";

function Navbar() {
  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold tracking-wide ${
      isActive ? "text-ink" : "text-ink/60"
    } hover:text-ink transition`;

  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-canvas/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ink text-canvas">
            JC
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-sage">Studio</p>
            <p className="font-display text-xl text-ink">JClothing</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" className={navLinkClass}>
            Shop
          </NavLink>
          <NavLink to="/mens" className={navLinkClass}>
            Men
          </NavLink>
          <NavLink to="/womens" className={navLinkClass}>
            Women
          </NavLink>
          <NavLink to="/kids" className={navLinkClass}>
            Kids
          </NavLink>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <FiSearch className="text-ink/60" />
          <input
            type="text"
            placeholder="Search"
            className="h-9 w-40 rounded-full border border-ink/10 bg-white px-4 text-xs"
          />
        </div>

        <div className="flex items-center gap-3">
          <Link to="/login" className="hidden sm:block">
            <Button variant="outline" className="h-10 px-4">
              <span className="inline-flex items-center gap-2">
                <FiUser />
                Sign in
              </span>
            </Button>
          </Link>
          <Link to="/cart" className="relative">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white">
              <FiShoppingBag />
            </div>
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-clay text-xs text-white">
              2
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
