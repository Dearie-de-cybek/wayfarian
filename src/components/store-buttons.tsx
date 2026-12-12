import { AppleLogo, GooglePlayLogo } from "@phosphor-icons/react/dist/ssr";
import { links } from "./links";

const stores = [
  { href: links.ios, Icon: AppleLogo, small: "Download on the", name: "App Store" },
  { href: links.android, Icon: GooglePlayLogo, small: "Get it on", name: "Google Play" },
];

export function StoreButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {stores.map(({ href, Icon, small, name }) => (
        <a
          key={name}
          href={href}
          className="flex items-center gap-3 rounded-full bg-ink py-3 pr-7 pl-5 text-card transition-transform duration-300 ease-road hover:-translate-y-0.5 active:scale-[0.98]"
        >
          <Icon size={28} weight="fill" aria-hidden />
          <span className="leading-tight">
            <span className="block text-xs opacity-75">{small}</span>
            <span className="block text-lg font-bold">{name}</span>
          </span>
        </a>
      ))}
    </div>
  );
}
