/* Unsplash photos are hotlinked, as their API guidelines ask. */
const url = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}`;

export function Photo({ id, alt, sizes, className, priority }: { id: string; alt: string; sizes: string; className?: string; priority?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url(id, 1200)}
      srcSet={[480, 800, 1200, 1800, 2400].map((w) => `${url(id, w)} ${w}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
    />
  );
}
