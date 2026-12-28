interface BrandEmblemProps {
  className?: string;
  alt?: string;
}

/**
 * Official circular crab emblem for Eng Seng Restaurant (永成餐室),
 * displayed across every circular logo slot on the site.
 */
export function BrandEmblem({ className = "h-10 w-10", alt = "Eng Seng Restaurant" }: BrandEmblemProps) {
  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full shadow-[0_4px_16px_rgba(0,0,0,0.48)] select-none ${className}`}
    >
      <img
        src="/assets/optimized/brand/eng-seng-logo.webp"
        alt={alt}
        width={512}
        height={512}
        loading="eager"
        decoding="async"
        draggable={false}
        className="block h-full w-full scale-[1.02] object-cover object-center"
      />
    </div>
  );
}
