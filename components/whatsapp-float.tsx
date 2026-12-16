"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/reach";
import { whatsappHref } from "@/content/school";

/**
 * The round WhatsApp button in the corner. Hidden on pages with a form, which show
 * the full buttons, and at the bottom of the footer, where it would cover the text.
 */
export function WhatsAppFloat() {
  const [atEnd, setAtEnd] = useState(false);
  useEffect(() => {
    const bar = document.querySelector(".footer-bar");
    if (!bar) return;
    const seen = new IntersectionObserver(([e]) => setAtEnd(e.isIntersecting));
    seen.observe(bar);
    return () => seen.disconnect();
  }, []);
  return (
    <a className="wa-float" data-hidden={atEnd} href={whatsappHref} target="_blank" rel="noopener" aria-label="Message the school on WhatsApp">
      <WhatsAppIcon />
    </a>
  );
}
