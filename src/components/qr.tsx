import QRCode from "qrcode";

export function Qr({ url, label }: { url: string; label: string }) {
  const { modules } = QRCode.create(url, { errorCorrectionLevel: "M" });
  let d = "";
  modules.data.forEach((on, i) => {
    if (on) d += `M${i % modules.size} ${Math.floor(i / modules.size)}h1v1h-1z`;
  });
  return (
    <figure className="w-32">
      <svg viewBox={`-2 -2 ${modules.size + 4} ${modules.size + 4}`} role="img" aria-label={`QR code for Wayfarian on ${label}`} className="rounded-2xl bg-card" shapeRendering="crispEdges">
        <path d={d} className="fill-ink" />
      </svg>
      <figcaption className="mt-2 text-center text-sm font-bold">{label}</figcaption>
    </figure>
  );
}
