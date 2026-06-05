"use client";

import { FormEvent } from "react";
import { Mail } from "lucide-react";

const paths = ["Artist", "Engineer", "Designer", "Curious"] as const;

export function JoinForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const path = String(formData.get("path") ?? "");
    const build = String(formData.get("build") ?? "");

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `More: ${path}`,
      "",
      "What I want to build:",
      build
    ].join("\n");

    const subject = encodeURIComponent(`Vancouver TekArt inquiry from ${name || "new member"}`);
    window.location.href = `mailto:hello@tekart.ca?subject=${subject}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      className="glass-line grid gap-5 p-5 sm:p-7"
      onSubmit={handleSubmit}
    >
      <div className="grid gap-2">
        <label className="text-sm font-semibold text-white" htmlFor="name">
          Name
        </label>
        <input
          className="min-h-12 border border-white/14 bg-black/30 px-3 text-white outline-none transition placeholder:text-white/36 focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/30"
          id="name"
          name="name"
          required
          type="text"
        />
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-semibold text-white" htmlFor="email">
          Email
        </label>
        <input
          className="min-h-12 border border-white/14 bg-black/30 px-3 text-white outline-none transition placeholder:text-white/36 focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/30"
          id="email"
          name="email"
          required
          type="email"
        />
      </div>

      <fieldset className="grid gap-3">
        <legend className="text-sm font-semibold text-white">
          Are you more artist / engineer / designer / curious?
        </legend>
        <div className="grid gap-2 sm:grid-cols-4">
          {paths.map((path) => (
            <label
              className="flex min-h-11 cursor-pointer items-center justify-center border border-white/14 bg-black/24 px-3 text-sm text-white/76 transition has-[:checked]:border-neon-lime has-[:checked]:bg-neon-lime has-[:checked]:text-ink-950"
              key={path}
            >
              <input className="sr-only" name="path" required type="radio" value={path} />
              {path}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-2">
        <label className="text-sm font-semibold text-white" htmlFor="project-idea">
          What do you want to build?
        </label>
        <textarea
          className="min-h-36 resize-y border border-white/14 bg-black/30 px-3 py-3 text-white outline-none transition placeholder:text-white/36 focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/30"
          id="project-idea"
          name="build"
          required
        />
      </div>

      <button
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-neon-lime px-5 py-3 font-semibold text-ink-950 outline-none transition hover:bg-white focus-visible:ring-2 focus-visible:ring-neon-cyan"
        type="submit"
      >
        <Mail className="h-5 w-5" aria-hidden="true" />
        Send
      </button>
    </form>
  );
}
