import React from "react";
import Button from "./Button";

function NewsletterForm() {
  return (
    <form className="flex w-full flex-col gap-3 sm:flex-row">
      <input
        type="email"
        required
        placeholder="Enter your email"
        className="h-12 flex-1 rounded-full border border-ink/10 bg-white px-5 text-sm text-ink focus:border-ink/40 focus:outline-none"
      />
      <Button className="h-12">Join the list</Button>
    </form>
  );
}

export default NewsletterForm;
