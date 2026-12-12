"use client";

import { List, NavigationArrow, X } from "@phosphor-icons/react";
import { useState } from "react";

const items = [["The app", "#tour"], ["Group rides", "#group"], ["Features", "#features"], ["FAQ", "#faq"]];

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-3 top-3 z-40 mx-auto max-w-3xl rounded-[28px] border border-card/60 bg-card/85 shadow-[0_12px_30px_-18px_oklch(0.3_0.06_70/0.6)] backdrop-blur-xl">
      <nav aria-label="Main" className="flex items-center gap-2 py-2 pr-2 pl-5">
        <a href="#top" className="flex items-center gap-2 text-lg font-black tracking-tight">
          <NavigationArrow size={18} weight="fill" className="text-marigold-deep" aria-hidden />
          Wayfarian
        </a>
        <ul className="ml-auto hidden gap-1 text-sm font-bold text-muted md:flex">
          {items.map(([label, href]) => (
            <li key={href}><a href={href} className="block rounded-full px-3 py-2 hover:bg-sand hover:text-ink">{label}</a></li>
          ))}
        </ul>
        <a href="#get" className="ml-auto rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-card active:scale-[0.98] md:ml-2">Get the app</a>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="grid size-10 place-items-center rounded-full bg-sand md:hidden">
          {open ? <X size={18} /> : <List size={18} />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="border-t border-sand p-2 font-bold md:hidden">
          {items.map(([label, href]) => (
            <li key={href}><a href={href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 active:bg-sand">{label}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}
