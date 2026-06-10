export function Logo({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    /* SVG logo, served as-is. next/image adds nothing for vector assets. */
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/logo-white-text.svg" alt="The Creative Strategist" className={className} />
  );
}
