"use client";

import { CaretLeft, CaretRight, Pause, Play } from "@phosphor-icons/react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Photo } from "./photo";
import { HomeScreen, Phone } from "./screens";
import { StoreButtons } from "./store-buttons";

const slides = [
  { id: "1558981806-ec527fa84c39", alt: "A motorcyclist riding an open highway at sunset", focus: "object-[40%_50%]" },
  { id: "1565716697084-4a97983007fa", alt: "A motorcycle silhouetted against a golden sunset", focus: "object-center" },
  { id: "1582092605221-bf4ddf388587", alt: "A rider on a desert road between rock towers at dusk", focus: "object-center" },
  { id: "1617375112754-3b599e496376", alt: "A rider on a long straight desert road", focus: "object-center" },
];
const HOLD = 6000;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const playing = !paused && !still;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % slides.length), HOLD);
    return () => clearTimeout(timer);
  }, [index, playing]);

  // Three depths: the landscape lags, the words drift, the phone runs ahead.
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", still ? "0%" : "28%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : 140]);
  const copyFade = useTransform(scrollYProgress, [0.35, 0.85], [1, still ? 1 : 0]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : -220]);
  const go = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);
  const control = "grid size-10 place-items-center rounded-full border border-card/30 bg-ink/40 text-card backdrop-blur hover:bg-card hover:text-ink";

  return (
    <section ref={ref} className="relative" aria-roledescription="carousel" aria-label="Life on the road">
      <div className="on-dark relative flex min-h-[94dvh] items-end overflow-hidden bg-ink lg:min-h-[max(100dvh,640px)]">
        <motion.div style={{ y: photoY }} className="absolute inset-x-0 top-0 h-[66%] will-change-transform lg:h-full">
          {slides.map((slide, i) => (
            <div key={slide.id} aria-hidden={i !== index} className={`slide absolute inset-0 ${i === index ? "slide-on" : ""}`}>
              <Photo id={slide.id} alt={slide.alt} sizes="(max-aspect-ratio: 3/2) 150vh, 100vw" priority={i === 0} className={`h-full w-full object-cover ${slide.focus}`} />
            </div>
          ))}
        </motion.div>
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink via-ink via-35% to-transparent to-68% lg:via-ink/55 lg:to-65%" />
        <motion.div style={{ y: copyY, opacity: copyFade }} className="relative mx-auto w-full max-w-6xl px-5 pb-24 text-card sm:px-8 lg:pb-28">
          <h1 className="rise max-w-[11ch] text-5xl leading-[0.92] font-black tracking-tighter min-[370px]:text-[3.25rem] sm:text-7xl xl:text-[6.5rem]">
            Every ride, on the <span className="text-marigold">record.</span>
          </h1>
          <p className="rise mt-5 max-w-[42ch] text-lg leading-relaxed font-semibold text-card/85 sm:text-xl" style={{ "--i": 1 } as React.CSSProperties}>
            Track your route and speed, keep photos where you took them, and put your whole crew on one live map.
          </p>
          <div className="rise mt-8 [&_a]:bg-card [&_a]:text-ink" style={{ "--i": 2 } as React.CSSProperties}>
            <StoreButtons />
          </div>
          <div className="mt-8 flex items-center gap-3">
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={control}><CaretLeft size={18} /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className={control}><CaretRight size={18} /></button>
            <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play slideshow" : "Pause slideshow"} className={control}>
              {paused ? <Play size={16} weight="fill" /> : <Pause size={16} weight="fill" />}
            </button>
            <div className="ml-2 flex gap-2">
              {slides.map((slide, i) => (
                <button key={slide.id} type="button" onClick={() => setIndex(i)} aria-label={`Show photo ${i + 1}`} aria-current={i === index} className="py-3">
                  <span className={`block h-1.5 overflow-hidden rounded-full bg-card/35 transition-all duration-500 ${i === index ? "w-10" : "w-4"}`}>
                    {i === index && <span className={`block h-full origin-left bg-marigold ${playing ? "progress" : ""}`} />}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
        {/* Road edge: the photo hands over to the page on the app's diagonal */}
        <svg aria-hidden className="absolute inset-x-0 -bottom-px h-16 w-full md:h-24" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 100L100 0V100Z" className="fill-paper" />
          <path d="M0 84L100 -16" fill="none" className="lane stroke-marigold" strokeWidth="5" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      <motion.div style={{ y: phoneY }} className="relative z-10 flex justify-center py-12 lg:pointer-events-none lg:absolute lg:right-[max(2rem,calc(50%-34rem))] lg:-bottom-40 lg:py-0">
        <div className="relative lg:pointer-events-auto lg:rotate-3 lg:[@media(max-height:820px)]:origin-bottom-right lg:[@media(max-height:820px)]:scale-[0.85]">
          <Phone label="Wayfarian home screen with odometer, ride statistics, level progress and badges">
            <HomeScreen />
          </Phone>
          <div aria-hidden className="absolute top-[68%] -left-4 flex items-center gap-3 rounded-2xl bg-card py-3 pr-5 pl-3 shadow-xl sm:-left-24">
            <span className="grid size-10 place-items-center rounded-full border-4 border-sos font-mono text-sm font-bold">60</span>
            <span className="leading-tight">
              <span className="block font-mono text-xl font-bold">54 km/h</span>
              <span className="block text-xs font-bold text-muted">Live speed and limit</span>
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
