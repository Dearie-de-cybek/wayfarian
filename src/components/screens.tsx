/* App screens rebuilt in HTML from the shipping UI. All names and figures are sample data. */
import {
  CalendarBlank, CaretRight, Crosshair, GasPump, GearSix, House, Lightning, ListBullets,
  MagnifyingGlass, MapTrifold, Moon, NavigationArrow, Path, Trophy,
} from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";
import { PhoneMap } from "./phone-map";

export function Phone({ children, className = "", label }: { children: ReactNode; className?: string; label: string }) {
  return (
    <div role="img" aria-label={label} className={`h-[622px] w-[300px] shrink-0 rounded-[52px] bg-ink p-[9px] shadow-[0_40px_60px_-30px_oklch(0.3_0.06_70/0.55)] select-none ${className}`}>
      <div aria-hidden className="relative h-full w-full overflow-hidden rounded-[44px] bg-paper text-ink">
        {children}
        <div className="absolute top-2.5 left-1/2 h-[22px] w-[82px] -translate-x-1/2 rounded-full bg-ink" />
      </div>
    </div>
  );
}

function Slope({ height }: { height: number }) {
  return (
    <svg className="absolute inset-x-0 top-0 w-full" height={height} viewBox="0 0 100 100" preserveAspectRatio="none">
      <path d="M0 0H100V55L0 100Z" className="fill-marigold" />
      <path d="M0 94L100 49" className="stroke-marigold-deep" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="9 8" vectorEffect="non-scaling-stroke" fill="none" />
    </svg>
  );
}

function TabBar({ active }: { active: "Home" | "Map" | "Log" | "Ranks" }) {
  const tabs = [["Home", House], ["Map", MapTrifold], null, ["Log", ListBullets], ["Ranks", Trophy]] as const;
  return (
    <div className="absolute inset-x-3 bottom-3 grid h-[52px] grid-cols-5 items-center rounded-[26px] bg-card text-[9px] font-bold text-muted shadow-lg">
      {tabs.map((tab) => {
        if (!tab) {
          return (
            <span key="go" className="mx-auto -mt-2 grid size-12 place-items-center rounded-2xl bg-marigold text-ink ring-4 ring-paper">
              <NavigationArrow size={18} weight="fill" />
            </span>
          );
        }
        const [name, Icon] = tab;
        return (
          <span key={name} className={`flex flex-col items-center gap-0.5 ${active === name ? "text-ink" : ""}`}>
            <Icon size={16} />
            {name}
          </span>
        );
      })}
    </div>
  );
}

export function HomeScreen() {
  return (
    <div className="relative h-full">
      <Slope height={270} />
      <div className="relative px-4 pt-11">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-full bg-ink text-xs font-bold text-marigold">NF</span>
          <div className="leading-tight">
            <p className="text-[10px] opacity-70">Good afternoon</p>
            <p className="text-sm font-extrabold">Nadia Ferro</p>
          </div>
          <span className="ml-auto grid size-8 place-items-center rounded-full bg-card/55"><GearSix size={16} /></span>
        </div>
        <p className="mt-4 text-[9px] font-extrabold tracking-[0.2em] opacity-60">ODOMETER</p>
        <div className="mt-1.5 flex items-end gap-1 font-mono text-xl font-bold">
          {"00128".split("").map((d, i) => (
            <span key={i} className="grid h-10 w-7 place-items-center rounded-md bg-ink text-card">{d}</span>
          ))}
          <span className="ml-1.5 grid h-10 w-7 place-items-center rounded-md bg-card">4</span>
          <span className="pb-1 font-sans text-xs">km</span>
        </div>
        <span className="mt-2 inline-block rounded-full bg-card/55 px-3 py-1 text-[10px] font-bold">Level 6</span>
        <div className="notch mt-6 grid grid-cols-3 divide-x divide-card/15 rounded-2xl bg-ink py-4 text-card">
          {[["ON ROAD", "31h 05m"], ["AVERAGE", "41 km/h"], ["TOP", "96 km/h"]].map(([k, v]) => (
            <div key={k} className="px-3">
              <p className="text-[8px] font-bold tracking-widest opacity-60">{k}</p>
              <p className="mt-1.5 font-mono text-[13px] font-bold whitespace-nowrap">{v}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs font-extrabold">160 XP to Level 7</p>
        <div className="mt-2 h-2.5 rounded-full bg-sand"><div className="h-full w-[68%] rounded-full bg-marigold" /></div>
        <div className="mt-4 flex justify-between text-sm font-extrabold">Badges <span className="text-[10px] text-muted">4 of 8</span></div>
        <div className="mt-3 grid grid-cols-3 text-center text-[10px] font-bold">
          {[["Night Owl", Moon, true], ["Road Captain", Path, true], ["Century", Lightning, false]].map(([name, Icon, won]) => {
            const I = Icon as typeof Moon;
            return (
              <div key={name as string}>
                <span className={`mx-auto grid size-11 rotate-45 place-items-center rounded-xl ${won ? "bg-marigold" : "border-2 border-dashed border-muted/60"}`}>
                  <I size={18} className="-rotate-45" />
                </span>
                <p className="mt-3">{name as string}</p>
              </div>
            );
          })}
        </div>
      </div>
      <TabBar active="Home" />
    </div>
  );
}

export function NewRideScreen() {
  return (
    <div className="relative h-full">
      <HomeScreen />
      <div className="absolute inset-0 bg-ink/50" />
      <div className="absolute inset-x-3 bottom-[76px] rounded-[30px] bg-card p-4">
        <div className="flex items-baseline justify-between">
          <p className="text-lg font-extrabold">New ride</p>
          <p className="font-mono text-[10px] text-muted">GPS ready</p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="notch rounded-2xl bg-marigold p-3">
            <NavigationArrow size={20} weight="fill" />
            <p className="mt-3 text-sm font-extrabold">Solo ride</p>
            <p className="text-[10px] leading-snug opacity-70">Just you and the road</p>
          </div>
          <div className="rounded-2xl bg-ink p-3 text-card">
            <div className="flex -space-x-1.5 text-[8px] font-bold text-ink">
              {["TO", "AB", "+3"].map((x, i) => (
                <span key={x} className={`grid size-5 place-items-center rounded-full ${["bg-marigold", "bg-sand", "bg-muted text-card"][i]}`}>{x}</span>
              ))}
            </div>
            <p className="mt-3 text-sm font-extrabold">Group ride</p>
            <p className="text-[10px] leading-snug opacity-60">Ride with your crew</p>
          </div>
        </div>
        <p className="mt-3 text-[10px] font-bold text-muted">Join a group ride with a code</p>
        <div className="mt-1.5 flex gap-2">
          <span className="flex-1 rounded-xl border border-sand bg-paper px-3 py-2.5 font-mono text-xs tracking-[0.2em] text-muted">WF-7K2Q</span>
          <span className="rounded-xl bg-ink px-4 py-2.5 text-xs font-bold text-card">Join</span>
        </div>
        <div className="mt-3 flex items-center gap-3 border-t border-sand pt-3">
          <span className="grid size-9 place-items-center rounded-xl bg-sand"><CalendarBlank size={16} /></span>
          <div>
            <p className="text-xs font-extrabold">Plan for later</p>
            <p className="text-[10px] text-muted">Set a date, get a reminder</p>
          </div>
          <CaretRight size={14} className="ml-auto" />
        </div>
      </div>
    </div>
  );
}

export function MapScreen() {
  return (
    <div className="relative h-full bg-sand">
      <PhoneMap />
      <div className="relative px-3 pt-11 text-xs font-bold">
        <div className="flex items-center gap-2 rounded-2xl bg-card p-2.5 text-muted shadow">
          <MagnifyingGlass size={16} /> Where to?
          <span className="ml-auto grid size-7 place-items-center rounded-full bg-ink text-[9px] text-marigold">NF</span>
        </div>
        <div className="mt-2 flex gap-1.5 text-[10px]">
          {["Fuel", "Food", "Hotels", "Sights", "Shops"].map((f, i) => (
            <span key={f} className={`rounded-full px-2.5 py-1.5 shadow-sm ${i ? "bg-card" : "bg-ink text-marigold"}`}>{f}</span>
          ))}
        </div>
      </div>
      <span className="absolute right-4 bottom-[192px] grid size-10 place-items-center rounded-xl bg-card shadow"><Crosshair size={18} /></span>
      <div className="notch absolute inset-x-3 bottom-[74px] rounded-3xl bg-card p-3">
        <div className="flex items-center gap-2.5">
          <span className="grid size-10 place-items-center rounded-xl bg-marigold"><GasPump size={18} /></span>
          <div><p className="text-sm font-extrabold">Fuel station</p><p className="text-[10px] text-muted">Hout Bay</p></div>
          <p className="mt-1 ml-auto self-start font-mono text-[11px]">1.21 km</p>
        </div>
        <p className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-marigold py-2.5 text-xs font-extrabold">
          <NavigationArrow size={12} weight="fill" /> Ride here
        </p>
      </div>
      <p className="absolute right-3 bottom-[174px] rounded bg-card/85 px-1 text-[7px] text-muted">© OpenStreetMap, OpenFreeMap</p>
      <TabBar active="Map" />
    </div>
  );
}

export function LogScreen() {
  const rides = [["Coast road at dusk", "48.2 km · 1h 12m"], ["Sunday breakfast run", "83.5 km · 2h 04m"], ["To home", "11.1 km · 0h 21m"]];
  return (
    <div className="relative h-full">
      <Slope height={250} />
      <div className="relative px-4 pt-12">
        <p className="text-2xl font-black">Journey Log</p>
        <p className="mt-3 text-[9px] font-extrabold tracking-[0.2em] opacity-60">GLOBAL RANK</p>
        <p className="text-5xl leading-none font-black">#12</p>
        <div className="mt-24 grid grid-cols-3 rounded-2xl bg-sand p-1 text-center text-[10px] font-bold text-muted">
          <span className="rounded-xl bg-card py-2 text-ink">Solo rides</span>
          <span className="py-2">Group rides</span>
          <span className="py-2">Challenges</span>
        </div>
        <p className="mt-4 text-[9px] font-extrabold tracking-[0.2em] text-muted">DECEMBER 2026</p>
        <div className="mt-2 divide-y divide-sand rounded-3xl bg-card px-4">
          {rides.map(([name, meta]) => (
            <div key={name} className="flex items-center justify-between py-3">
              <div><p className="text-xs font-extrabold">{name}</p><p className="mt-0.5 font-mono text-[10px] text-muted">{meta}</p></div>
              <CaretRight size={14} />
            </div>
          ))}
        </div>
      </div>
      <TabBar active="Log" />
    </div>
  );
}

export function RanksScreen() {
  const rows = [["4", "Kestrel", "212.6"], ["5", "Dayo Marsh", "188.3"], ["6", "pinewood", "171.9"], ["7", "Ines Ruiz", "154.0"]];
  return (
    <div className="relative h-full">
      <Slope height={220} />
      <div className="relative px-4 pt-12">
        <p className="text-2xl font-black">Leaderboard</p>
        <div className="mt-3 inline-flex rounded-2xl bg-marigold-deep/20 p-1 text-[11px] font-bold">
          <span className="rounded-xl bg-ink px-4 py-1.5 text-marigold">Global</span><span className="px-4 py-1.5">Friends</span>
        </div>
        <p className="mt-2.5 text-[9px] font-extrabold tracking-[0.2em] opacity-60">DISTANCE</p>
        <div className="mt-10 grid grid-cols-3 items-end gap-2">
          {[["P2", "Maro", "309 km", "pt-2"], ["P1", "Sefa O.", "418 km", "pt-6"], ["P3", "Juno", "264 km", "pt-0"]].map(([p, n, km, lift]) => (
            <div key={p} className={`rounded-t-md border-x-2 border-t-2 border-ink/70 px-2 pb-2 ${lift}`}>
              <p className={`mt-1 text-xl font-black ${p === "P1" ? "text-marigold-deep" : ""}`}>{p}</p>
              <p className="truncate text-[10px] font-extrabold">{n}</p>
              <p className="font-mono text-[9px] text-muted">{km}</p>
            </div>
          ))}
        </div>
        <div className="mt-2 divide-y divide-sand border-t border-sand text-[11px] font-bold">
          {rows.map(([r, n, km]) => (
            <div key={r} className="flex items-center gap-3 py-2.5">
              <span className="w-3 text-muted">{r}</span>
              <span className="grid size-7 place-items-center rounded-full bg-sand text-[9px]">{n.slice(0, 2).toUpperCase()}</span>
              {n}<span className="ml-auto font-mono">{km} km</span>
            </div>
          ))}
        </div>
        <div className="notch mt-1 flex items-center gap-3 rounded-2xl bg-marigold p-3 text-xs font-extrabold">
          #12 <span className="grid size-7 place-items-center rounded-full bg-ink text-[9px] text-marigold">NF</span> You
          <span className="ml-auto pr-2 font-mono">128.4 km</span>
        </div>
      </div>
      <TabBar active="Ranks" />
    </div>
  );
}
