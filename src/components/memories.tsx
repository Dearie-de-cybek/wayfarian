import { MapPin } from "@phosphor-icons/react/dist/ssr";
import { Photo } from "./photo";

type Shot = [id: string, alt: string, place: string, detail: string, wide?: boolean];

const rows: Shot[][] = [
  [
    ["1690540293162-bfb097e68a34", "Riders on a winding road through a green valley", "KM 12", "Valley run"],
    ["1581793745862-99fde7fa73d2", "A rider on a mountain highway", "KM 86", "Over the pass", true],
    ["1790801137431-61462b141580", "Cyclists on a winding mountain road", "KM 31", "Sunday climb"],
    ["1617375112754-3b599e496376", "A rider on a straight desert road at dusk", "KM 54", "Last light", true],
    ["1575312363468-c8455fb38a76", "A rider beside a parked motorcycle under heavy cloud", "KM 140", "Quick stop", true],
  ],
  [
    ["1565716697084-4a97983007fa", "A motorcycle silhouetted against a sunset", "KM 7", "Golden hour", true],
    ["1790396282668-376e11a76320", "A red car on a coast road", "KM 23", "Coast drive"],
    ["1714014167813-131977c9e7bf", "A group of riders on a tree lined road", "KM 45", "With the crew", true],
    ["1590507022928-b8db9b188154", "A rider leaning through a bend", "KM 19", "Hairpin three"],
    ["1582092605221-bf4ddf388587", "A rider on a dirt road between rock towers", "KM 63", "Off the map", true],
  ],
];

function Reel({ shots, reverse }: { shots: Shot[]; reverse?: boolean }) {
  return (
    <div className="overflow-hidden">
      <ul className={`reel flex w-max ${reverse ? "reel-reverse" : ""}`}>
        {/* The list is doubled so the loop has no seam */}
        {[...shots, ...shots].map(([id, alt, km, name, wide], i) => (
          <li key={`${id}-${i}`} aria-hidden={i >= shots.length} className="pr-4">
            <figure className={`relative h-56 overflow-hidden rounded-3xl bg-sand md:h-80 ${wide ? "w-80 md:w-[30rem]" : "w-44 md:w-64"}`}>
              <Photo id={id} alt={alt} sizes={wide ? "480px" : "260px"} className="kenburns h-full w-full object-cover" />
              <figcaption className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-card py-1.5 pr-4 pl-2 text-sm font-extrabold shadow-lg">
                <MapPin size={18} weight="fill" className="text-marigold-deep" aria-hidden />
                <span className="font-mono">{km}</span>
                {name}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Memories() {
  return (
    <section id="memories" className="pt-24 pb-8 md:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="max-w-[14ch] text-4xl leading-[1.02] font-black tracking-tight text-balance md:text-6xl">
          Your photos remember where.
        </h2>
        <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-muted">
          Snap during a ride and each shot is geotagged, shown as a pin on the map and collected into that trip&apos;s album.
        </p>
      </div>
      <div className="mt-12 space-y-4">
        <Reel shots={rows[0]} />
        <Reel shots={rows[1]} reverse />
      </div>
    </section>
  );
}
