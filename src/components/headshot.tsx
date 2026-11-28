import Image from "next/image";
import clsx from "clsx";
import { withBase } from "@/lib/base-path";

/**
 * Andres's headshot on the blue circle (same file as itsandresdiaz.com).
 * The photo's corners fade to white, so a radial mask fades them to transparent
 * instead. That way the blue circle sits cleanly on navy panels and white cards alike.
 */
const FADE_MASK = "radial-gradient(closest-side, #000 88%, transparent 100%)";

export function Headshot({
  size,
  className,
  priority = false,
}: {
  size: number;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={withBase("/andres-headshot-circle.png")}
      alt="Andres Diaz, founder of The Creative Strategist"
      width={size}
      height={size}
      priority={priority}
      className={clsx("shrink-0 select-none", className)}
      style={{ width: size, height: size, WebkitMaskImage: FADE_MASK, maskImage: FADE_MASK }}
    />
  );
}
