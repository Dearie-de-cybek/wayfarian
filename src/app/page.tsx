import {
  Bell, CloudSlash, Plus, ShieldCheck, Siren,
} from "@phosphor-icons/react/dist/ssr";
import { Hero } from "@/components/hero";
import { links } from "@/components/links";
import { LiveMap } from "@/components/live-map";
import { Memories } from "@/components/memories";
import { Nav } from "@/components/nav";
import { Closing } from "@/components/closing";
import { Showcase } from "@/components/showcase";

const wrap = "mx-auto max-w-6xl px-5 sm:px-8";
const h2 = "text-4xl leading-[1.02] font-black tracking-tight text-balance md:text-6xl";

const faqs = [
  ["Is Wayfarian free?", "Yes. It is free to download on both the App Store and Google Play."],
  ["What can I ride or drive?", "Anything that moves you: motorcycle, car, truck or bicycle."],
  ["Does it work without signal?", "Yes. Your ride keeps recording offline so you do not lose tracking data. Live group locations need a connection."],
  ["Who can see my location?", "Riders in your group see your live position during a group ride. You control location permission in your phone settings, and the privacy policy lists the services that process your data."],
  ["How do I join a friend's ride?", "Open New ride, type the group code your friend sends you, and tap Join."],
  ["Can I delete my account?", "Yes. You can request account deletion and a copy of your data at any time."],
];

function GroupRides() {
  return (
    <section id="group" className="on-dark bg-ink py-24 text-card md:py-32">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]`}>
        <div className="reveal">
          <h2 className={h2}>Nobody gets lost at the back.</h2>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-card/70">
            Create a group, share the code, and everyone rides on one shared map with live positions and progress.
          </p>
          <p className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-card/15 px-5 py-4">
            <span className="text-sm text-card/60">Group code</span>
            <span className="font-mono text-2xl font-bold tracking-[0.2em] text-marigold">WF-7K2Q</span>
          </p>
        </div>
        <LiveMap />
      </div>
    </section>
  );
}

function Features() {
  const tile = "reveal rounded-[32px] p-7 md:p-9";
  const h3 = "text-2xl font-black tracking-tight md:text-3xl";
  return (
    <section id="features" className="py-24 md:py-32">
      <div className={wrap}>
        <h2 className={`${h2} max-w-[16ch]`}>More than a line on a map.</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-6">
          <article className={`${tile} notch bg-marigold md:col-span-3`}>
            <Bell size={32} aria-hidden />
            <h3 className={`${h3} mt-5`}>Plan it, then make it</h3>
            <p className="mt-3 leading-relaxed">Schedule a ride and start it with one tap when the day comes.</p>
          </article>
          <article className={`${tile} bg-card md:col-span-3`}>
            <CloudSlash size={32} aria-hidden />
            <h3 className={`${h3} mt-5`}>No bars, no problem</h3>
            <p className="mt-3 leading-relaxed text-muted">Recording carries on offline, with battery friendly background tracking.</p>
          </article>
          <article className={`${tile} on-dark bg-ink text-card md:col-span-3`}>
            <Siren size={32} weight="fill" className="text-marigold" aria-hidden />
            <h3 className={`${h3} mt-5`}>Built for the live ride</h3>
            <p className="mt-3 leading-relaxed text-card/70">Speed, the limit sign for your road, XP and a one-tap SOS on a single screen.</p>
          </article>
          <article className={`${tile} bg-sand md:col-span-3`}>
            <ShieldCheck size={32} aria-hidden />
            <h3 className={`${h3} mt-5`}>Your data belongs to you</h3>
            <p className="mt-3 leading-relaxed text-muted">We do not sell your personal data. Delete single journeys, or your whole account.</p>
            <a href={links.privacy} className="mt-4 inline-block font-bold underline underline-offset-4">Read the privacy policy</a>
          </article>
        </div>
      </div>
    </section>
  );
}

function Progress() {
  const badges = [["Night Owl", true], ["Road Captain", true], ["Century", false], ["Weekly quest", false], ["Streak", false]] as const;
  return (
    <section className="pb-24 md:pb-32">
      <div className={`${wrap} reveal grid gap-12 border-t-2 border-sand pt-16 lg:grid-cols-2`}>
        <div>
          <h2 className="text-3xl font-black tracking-tight md:text-5xl">A reason to take the long way.</h2>
          <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-muted">Finished journeys earn XP and levels. Weekly quests, streaks and badges give the next one a purpose.</p>
        </div>
        <ul className="flex flex-wrap content-center gap-x-6 gap-y-8">
          {badges.map(([name, won]) => (
            <li key={name} className="w-24 text-center text-sm font-bold">
              <span className={`mx-auto block size-14 rotate-45 rounded-2xl ${won ? "bg-marigold" : "border-2 border-dashed border-muted/50"}`} />
              <span className="mt-5 block">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="pb-24 md:pb-32">
      <div className={`${wrap} grid gap-10 lg:grid-cols-[0.6fr_1.4fr]`}>
        <h2 className={h2}>Before you set off.</h2>
        <div className="divide-y-2 divide-sand border-y-2 border-sand">
          {faqs.map(([q, a]) => (
            <details key={q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-extrabold [&::-webkit-details-marker]:hidden">
                {q}
                <Plus size={20} className="shrink-0 transition-transform duration-300 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="max-w-[60ch] pb-6 leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Showcase />
        <GroupRides />
        <Memories />
        <Features />
        <Progress />
        <Faq />
      </main>
      <Closing />
    </>
  );
}
