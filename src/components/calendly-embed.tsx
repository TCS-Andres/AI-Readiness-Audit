"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement;
        prefill?: { name?: string; email?: string };
      }) => void;
    };
  }
}

const SCRIPT_SRC = "https://assets.calendly.com/assets/external/widget.js";

interface CalendlyEmbedProps {
  url: string;
  name?: string;
  email?: string;
}

export function CalendlyEmbed({ url, name, email }: CalendlyEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Prefill name and email straight in the URL params per Calendly's docs.
    const params = new URLSearchParams({ hide_gdpr_banner: "1", primary_color: "F28D3D" });
    if (name) params.set("name", name);
    if (email) params.set("email", email);
    const brandedUrl = `${url}${url.includes("?") ? "&" : "?"}${params.toString()}`;

    const init = () => {
      const parent = containerRef.current;
      if (!parent || !window.Calendly) return;
      parent.innerHTML = "";
      window.Calendly.initInlineWidget({
        url: brandedUrl,
        parentElement: parent,
        prefill: { name, email },
      });
    };

    if (window.Calendly) {
      init();
      return;
    }

    let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = SCRIPT_SRC;
      script.async = true;
      document.body.appendChild(script);
    }
    script.addEventListener("load", init);
    return () => script?.removeEventListener("load", init);
  }, [url, name, email]);

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-soft">
      <div ref={containerRef} style={{ minWidth: "300px", height: "740px" }} />
    </div>
  );
}
