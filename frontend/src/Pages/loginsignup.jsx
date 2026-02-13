import React, { useState } from "react";
import Button from "../Components/UI/Button";

function Loginsignup() {
  const [mode, setMode] = useState("signin");

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1fr_1.1fr] md:items-center">
      <div className="rounded-[2.5rem] bg-ink p-10 text-canvas shadow-soft">
        <p className="text-xs uppercase tracking-[0.3em] text-sand">Member space</p>
        <h1 className="mt-4 font-display text-3xl">
          {mode === "signin" ? "Welcome back." : "Create your account."}
        </h1>
        <p className="mt-4 text-sm text-canvas/70">
          Manage orders, save favorites, and get early access to new drops.
        </p>
        <div className="mt-6 flex gap-2">
          <button
            className={`rounded-full px-4 py-2 text-xs font-semibold ${
              mode === "signin" ? "bg-canvas text-ink" : "bg-canvas/10"
            }`}
            onClick={() => setMode("signin")}
          >
            Sign in
          </button>
          <button
            className={`rounded-full px-4 py-2 text-xs font-semibold ${
              mode === "signup" ? "bg-canvas text-ink" : "bg-canvas/10"
            }`}
            onClick={() => setMode("signup")}
          >
            Create account
          </button>
        </div>
      </div>

      <div className="rounded-[2.5rem] bg-white p-10 shadow-soft">
        <form className="flex flex-col gap-4">
          {mode === "signup" && (
            <input
              type="text"
              placeholder="Full name"
              className="h-12 rounded-full border border-ink/10 px-5 text-sm"
            />
          )}
          <input
            type="email"
            placeholder="Email address"
            className="h-12 rounded-full border border-ink/10 px-5 text-sm"
          />
          <input
            type="password"
            placeholder="Password"
            className="h-12 rounded-full border border-ink/10 px-5 text-sm"
          />
          {mode === "signup" && (
            <input
              type="password"
              placeholder="Confirm password"
              className="h-12 rounded-full border border-ink/10 px-5 text-sm"
            />
          )}
          <Button className="mt-2">
            {mode === "signin" ? "Sign in" : "Create account"}
          </Button>
          <p className="text-xs text-ink/60">
            By continuing, you agree to the Terms and Privacy Policy.
          </p>
        </form>
      </div>
    </div>
  );
}

export default Loginsignup;
