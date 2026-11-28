import { withBase } from "@/lib/base-path";

/** Dark-text logo for the light page; white-text logo for navy panels. */
export function Logo({
  className = "h-8 w-auto",
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  return (
    /* SVG logo, served as-is. next/image adds nothing for vector assets. */
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={withBase(onDark ? "/logo-white-text.svg" : "/logo-black-text.svg")}
      alt="The Creative Strategist"
      className={className}
    />
  );
}
