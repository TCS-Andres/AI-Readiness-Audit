import { site } from "@/lib/content";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-white/10 px-6 py-10">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
        <Logo className="h-6 w-auto opacity-90" />
        <div className="flex flex-col items-center gap-1 text-sm text-white/60 sm:flex-row sm:gap-4">
          <a href={site.url} className="transition hover:text-orange">
            {site.displayUrl}
          </a>
          <a href={`mailto:${site.email}`} className="transition hover:text-orange">
            {site.email}
          </a>
        </div>
        <p className="text-xs text-white/35">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
