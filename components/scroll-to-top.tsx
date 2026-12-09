"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Forces immediate scroll-to-top when navigating to a case study route without a hash,
 * preventing smooth-scroll lag or preserved scroll offsets from the previous page.
 */
export function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname]);

  return null;
}
