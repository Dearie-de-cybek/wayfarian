"use client";

import { ArrowCounterClockwise, Bell, CloudSlash, ShieldCheck, Siren, Star, Trophy } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { links } from "./links";

const perks = [
  { name: "Planner", Icon: Bell, title: "Plan it, then make it", body: "Schedule a ride and start it with one tap when the day comes." },
  { name: "Off grid", Icon: CloudSlash, title: "No bars, no problem", body: "Recording carries on offline, with battery friendly background tracking." },
  { name: "Cockpit", Icon: Siren, title: "Built for the live ride", body: "Speed, the limit sign for your road, XP and a one-tap SOS on a single screen." },
  { name: "Guardian", Icon: ShieldCheck, title: "Your data belongs to you", body: "We do not sell your personal data. Delete single journeys, or your whole account.", privacy: true },
];
const XP = 250;

export function Quests() {
  const still = useReducedMotion();
  const [got, setGot] = useState<string[]>([]);
  const full = got.length === perks.length;

  return (
    <section id="features" className="on-dark bg-ink py-24 text-card md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-[16ch] text-4xl leading-[1.02] font-black tracking-tight text-balance md:text-6xl">More than a line on a map.</h2>
          {/* Score board */}
          <div className="w-full rounded-3xl border-2 border-card/15 p-5 lg:w-96">
            <div className="flex items-center justify-between gap-3 font-mono font-bold">
              <span aria-live="polite">{got.length}/{perks.length} perks</span>
              <span className="text-marigold">{got.length * XP} XP</span>
            </div>
            <div aria-hidden className="mt-3 grid grid-cols-4 gap-1.5">
              {perks.map((p, i) => (
                <span key={p.name} className="h-3 -skew-x-12 overflow-hidden bg-card/15">
                  <span className={`block h-full origin-left bg-marigold transition-transform duration-500 ${i < got.length ? "scale-x-100" : "scale-x-0"}`} />
                </span>
              ))}
            </div>
            <div className="mt-3 flex min-h-6 items-center justify-between gap-3 text-sm font-bold">
              {full ? (
                <>
                  <a href="#get" className="flex items-center gap-2 text-marigold underline underline-offset-4"><Trophy size={18} weight="fill" aria-hidden />Full loadout. Go ride.</a>
                  <button type="button" onClick={() => setGot([])} className="flex items-center gap-1.5 text-card/60 hover:text-card"><ArrowCounterClockwise size={16} aria-hidden />Replay</button>
                </>
              ) : (
                <span className="text-card/60">Tap each card to collect your loadout.</span>
              )}
            </div>
          </div>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map(({ name, Icon, title, body, privacy }, i) => {
            const on = got.includes(name);
            return (
              <motion.li
                key={name}
                initial={still ? false : { opacity: 0, y: 60, rotate: i % 2 ? 4 : -4 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                whileHover={still ? undefined : { y: -10, rotate: i % 2 ? 1.5 : -1.5 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: "spring", stiffness: 140, damping: 16, delay: i * 0.08 }}
                className={`flex flex-col rounded-[28px] border-2 p-6 text-center transition-colors duration-300 ${on ? "border-marigold bg-marigold text-ink" : "border-card/15 bg-card/5"}`}
              >
                <div className="flex items-center justify-between font-mono text-xs font-bold">
                  <span>LVL 0{i + 1}</span>
                  <span className="flex gap-0.5" aria-hidden>
                    {[0, 1, 2].map((s) => <Star key={s} size={14} weight={on ? "fill" : "regular"} />)}
                  </span>
                </div>
                <motion.span
                  aria-hidden
                  animate={still ? {} : { rotate: on ? 405 : 45, scale: on ? 1.1 : 1 }}
                  initial={{ rotate: 45 }}
                  transition={{ type: "spring", stiffness: 90, damping: 14 }}
                  className={`mx-auto mt-9 grid size-20 place-items-center rounded-3xl ${on ? "bg-ink text-marigold" : "border-2 border-dashed border-card/35 text-card"}`}
                >
                  <Icon size={36} weight="fill" className="-rotate-45" />
                </motion.span>
                <p className={`mt-9 font-mono text-xs font-bold tracking-widest uppercase ${on ? "text-ink/70" : "text-marigold"}`}>{name}</p>
                <h3 className="mt-2 text-2xl leading-tight font-black tracking-tight">{title}</h3>
                <p className={`mt-3 text-sm leading-relaxed ${on ? "text-ink/80" : "text-card/70"}`}>{body}</p>
                {privacy && <a href={links.privacy} className="mt-3 text-sm font-bold underline underline-offset-4">Read the privacy policy</a>}
                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-label={`Collect the ${name} perk`}
                    onClick={() => !on && setGot([...got, name])}
                    className={`w-full rounded-full py-3 text-sm font-extrabold transition-transform active:scale-95 ${on ? "bg-ink text-card" : "bg-card text-ink hover:bg-marigold"}`}
                  >
                    {on ? "Collected" : `Collect +${XP} XP`}
                  </button>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
