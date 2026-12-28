import manifest from "@/data/asset-manifest.json";

// Pre-dithered 1-bit asset. Width/height from the pipeline manifest keep CLS at 0.
// AVIF source is emitted only when the manifest holds an avif size for that key.
// real: continuous-tone grayscale photo (portrait-id) — skip pixelated rendering.

type Asset = { width: number; height: number; png?: number; avif?: number };
const assets = manifest as Record<string, Asset>;

export default function DitherImg({
  name,
  alt,
  className = "",
  eager = false,
  sizes,
  hero = false,
  real = false,
}: {
  name: string;
  alt: string;
  className?: string;
  eager?: boolean;
  sizes?: string;
  hero?: boolean;
  real?: boolean;
}) {
  const m = assets[name];
  if (!m) return null;
  return (
    <picture>
      {m.avif ? <source type="image/avif" srcSet={`/d/${name}.avif`} sizes={sizes} /> : null}
      <img
        src={`/d/${name}.png`}
        alt={alt}
        width={m.width}
        height={m.height}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding={eager ? "sync" : "async"}
        draggable={false}
        {...(hero ? { "data-hero": true, "data-hero-img": true } : null)}
        className={`${real ? "real-photo" : "pixelated"} ${className}`}
      />
    </picture>
  );
}
