"use client";

import {
  Bell, BellRinging, CalendarCheck, Camera, ChartBar, Funnel, GasPump, GlobeHemisphereWest, Hash, Lightning, MapPin, Medal, NavigationArrow, Path, Ruler, Speedometer, Trophy, UsersThree,
} from "@phosphor-icons/react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Photo } from "./photo";
import { LogScreen, MapScreen, NewRideScreen, Phone, RanksScreen } from "./screens";

const rows = [
  {
    title: "Start in two taps",
    body: "Ride solo, gather a group, or punch in a friend's code. Planning ahead works too.",
    points: [[NavigationArrow, "Solo and group rides from one button"], [Hash, "Join a crew with a short code"], [BellRinging, "Reminders 3, 2 and 1 day before"]] as const,
    Screen: NewRideScreen,
    label: "New ride sheet with solo, group, join by code and plan for later options",
    photo: ["1558979159-3d3c5cc7c10b", "Two riders heading out together"],
    chips: [
      { Icon: Bell, title: "Sunday run is tomorrow", sub: "Reminder" },
      { Icon: UsersThree, title: "Tobi joined WF-7K2Q", sub: "Group ride" },
    ],
    tone: "bg-paper text-ink",
    accent: "bg-marigold",
    soft: "text-muted",
  },
  {
    title: "Find the next stop",
    body: "Fuel, food, places to stay and sights sit right on the map. Pick one and ride there.",
    points: [[Funnel, "Filter by what you need"], [Ruler, "See the distance before you go"], [Camera, "Your ride photos show up as pins"]] as const,
    Screen: MapScreen,
    label: "Map with category filters and a nearby fuel station 1.21 kilometres away",
    photo: ["1575312363468-c8455fb38a76", "A rider standing beside a motorcycle looking at the mountains"],
    chips: [
      { Icon: GasPump, title: "Fuel, 1.21 km", sub: "Nearest stop" },
      { Icon: MapPin, title: "Photo pinned", sub: "KM 31" },
    ],
    tone: "bg-ink text-card on-dark",
    accent: "bg-marigold",
    soft: "text-card/70",
  },
  {
    title: "Every ride, written down",
    body: "Route, distance, time, average and top speed are saved to your journey log the moment you finish.",
    points: [[UsersThree, "Solo and group rides kept apart"], [ChartBar, "Weekly, monthly and all-time records"], [Lightning, "XP for every finished journey"]] as const,
    Screen: LogScreen,
    label: "Journey log listing recent rides with distance and duration",
    photo: ["1590523815031-8a4c011eae39", "A motorcyclist taking a curve"],
    chips: [
      { Icon: Path, title: "48.2 km in 1h 12m", sub: "Coast road at dusk" },
      { Icon: Speedometer, title: "41 km/h average", sub: "Saved to your log" },
    ],
    tone: "bg-paper text-ink",
    accent: "bg-marigold",
    soft: "text-muted",
  },
  {
    title: "See where you stand",
    body: "Global and friends leaderboards for distance, speed and trips, with your own row always in sight.",
    points: [[GlobeHemisphereWest, "Global and friends boards"], [Speedometer, "Distance, speed and trip counts"], [Medal, "Badges, streaks and weekly quests"]] as const,
    Screen: RanksScreen,
    label: "Leaderboard with a top three podium and your rank pinned below",
    photo: ["1617046916956-a53097f577dd", "A rider on a mountain road"],
    chips: [
      { Icon: Trophy, title: "Up to #12", sub: "Global distance" },
      { Icon: CalendarCheck, title: "Weekly quest done", sub: "Streak kept" },
    ],
    tone: "bg-marigold text-ink",
    accent: "bg-card",
    soft: "text-ink/75",
  },
];

function Row({ row, flip }: { row: (typeof rows)[number]; flip: boolean }) {
  const { title, body, points, Screen, label, photo, chips, tone, accent, soft } = row;
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], still ? ["0%", "0%"] : ["-9%", "9%"]);
  const phoneY = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [90, -70]);
  const nearY = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [150, -130]);
  const farY = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [40, -30]);

  return (
    <div className={`overflow-hidden py-20 md:py-28 ${tone}`}>
      <div ref={ref} className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <motion.div
          initial={still ? false : { opacity: 0, x: flip ? 48 : -48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ type: "spring", stiffness: 80, damping: 18 }}
          className={`lg:col-span-5 ${flip ? "lg:order-2 lg:pl-8" : "lg:pr-8"}`}
        >
          <h3 className="text-4xl leading-[1.02] font-black tracking-tight text-balance md:text-5xl">{title}</h3>
          <p className={`mt-5 max-w-[44ch] text-lg leading-relaxed ${soft}`}>{body}</p>
          <ul className="mt-8 space-y-3">
            {points.map(([PointIcon, point]) => (
              <li key={point} className="flex items-center gap-3 font-bold">
                <span className={`grid size-10 shrink-0 place-items-center rounded-xl text-ink ${accent}`}><PointIcon size={20} weight="fill" aria-hidden /></span>
                {point}
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="relative flex justify-center lg:col-span-7">
          {/* The stage: a photograph behind, the phone in front, notifications nearest */}
          <div className="absolute inset-x-0 top-12 bottom-12 overflow-hidden rounded-[40px]">
            <motion.div style={{ y: photoY }} className="absolute inset-x-0 -inset-y-[12%]">
              <Photo id={photo[0]} alt={photo[1]} sizes="(min-width: 1024px) 660px, 100vw" className="h-full w-full object-cover" />
            </motion.div>
            <div aria-hidden className="absolute inset-0 bg-ink/25" />
          </div>
          <motion.div style={{ y: phoneY }} className={`relative ${flip ? "sm:-rotate-3" : "sm:rotate-3"}`}>
            <Phone label={label}><Screen /></Phone>
          </motion.div>
          {chips.map(({ Icon, title: chip, sub }, i) => (
            <motion.div
              key={chip}
              aria-hidden
              style={{ y: i ? nearY : farY }}
              className={`absolute hidden items-center gap-3 rounded-2xl bg-card py-3 pr-5 pl-3 text-ink shadow-2xl sm:flex ${i ? "right-0 bottom-28 sm:right-4" : "top-28 left-0 sm:left-4"}`}
            >
              <span className="grid size-10 place-items-center rounded-xl bg-marigold"><Icon size={20} weight="fill" /></span>
              <span className="leading-tight">
                <span className="block text-sm font-extrabold whitespace-nowrap">{chip}</span>
                <span className="block text-xs font-bold text-muted">{sub}</span>
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Showcase() {
  return (
    <section id="tour" className="pt-16 lg:pt-56">
      <h2 className="mx-auto max-w-6xl px-5 text-4xl leading-[1.02] font-black tracking-tight sm:px-8 md:text-6xl">
        From kickstand to leaderboard.
      </h2>
      <div className="mt-4">
        {rows.map((row, i) => <Row key={row.title} row={row} flip={i % 2 === 1} />)}
      </div>
    </section>
  );
}
