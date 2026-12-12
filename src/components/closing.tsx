import { FacebookLogo, InstagramLogo, XLogo } from "@phosphor-icons/react/dist/ssr";
import { links } from "./links";
import { Photo } from "./photo";
import { Qr } from "./qr";
import { StoreButtons } from "./store-buttons";

const social = [[links.instagram, "Instagram", InstagramLogo], [links.facebook, "Facebook", FacebookLogo], [links.x, "X", XLogo]] as const;
const link = "text-card/85 hover:text-marigold";

/* Download call to action and footer share one photograph. */
export function Closing() {
  return (
    <footer className="on-dark relative isolate overflow-hidden bg-ink text-card">
      <div aria-hidden className="closing-photo absolute inset-0 -z-20">
        <Photo id="1714014167813-131977c9e7bf" alt="" sizes="100vw" className="h-full w-full object-cover" />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-ink/70 via-ink/70 to-ink" />

      <div id="get" className="relative">
        <svg aria-hidden className="absolute inset-0 -z-10 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M-5 100L105 20" fill="none" className="lane stroke-marigold" strokeWidth="5" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-28 sm:px-8 md:py-40 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="max-w-[11ch] text-5xl leading-[0.95] font-black tracking-tighter md:text-7xl">
              The journey is <span className="text-marigold">you.</span>
            </h2>
            <p className="mt-5 max-w-[40ch] text-lg font-semibold text-card/85">Get Wayfarian free and put your next ride on the record.</p>
            <StoreButtons className="mt-8 [&_a]:bg-card [&_a]:text-ink" />
          </div>
          <div className="hidden gap-4 text-card md:flex">
            <Qr url={links.ios} label="iPhone" />
            <Qr url={links.android} label="Android" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl border-t border-card/15 px-5 py-16 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="text-2xl font-black">Wayfarian</p>
            <p className="mt-2 max-w-[34ch] text-card/70">Follow your path, keep your memories.</p>
            <div className="mt-5 flex gap-2">
              {social.map(([href, name, Icon]) => (
                <a key={name} href={href} aria-label={name} className="grid size-11 place-items-center rounded-full bg-card/10 hover:bg-marigold hover:text-ink"><Icon size={20} aria-hidden /></a>
              ))}
            </div>
          </div>
          <ul className="space-y-3 font-bold">
            <li><a href="#tour" className={link}>The app</a></li>
            <li><a href="#features" className={link}>Features</a></li>
            <li><a href={links.shop} rel="sponsored noopener" className={link}>Shop gear on Amazon</a></li>
          </ul>
          <ul className="space-y-3 font-bold">
            <li><a href={links.privacy} className={link}>Privacy</a></li>
            <li><a href={links.deletion} className={link}>Delete account</a></li>
            <li><a href={`mailto:${links.email}`} className={link}>Contact us</a></li>
          </ul>
        </div>
        <p className="mt-12 text-sm text-card/60">
          © 2026 Wayfarian. As an Amazon Associate, Wayfarian earns from qualifying purchases. App screens and map rides show sample data. Photos are illustrative, from Unsplash: Harley-Davidson, Jeremy Bishop, Spencer Davis, Thanuj Mathew, Jusdevoyage, Rick Barrett, Speedy Sandy, Benjamin Hassel, Andrés Mendoza, Erik Mclean, Kevin Oetiker and Denis. Ride within the law and do not use your phone while moving.
        </p>
      </div>
    </footer>
  );
}
