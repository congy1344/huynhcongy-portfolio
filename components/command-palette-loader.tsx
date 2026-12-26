"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const LazyCommandPalette = dynamic(
  () => import("@/components/command-palette").then((mod) => mod.CommandPalette),
  { ssr: false }
);

/**
 * Defers loading the Command Palette bundle until the user clicks Quick Menu or presses Cmd/Ctrl+K.
 */
export function CommandPaletteLoader() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (mounted) return;

    const onOpenEvent = () => setMounted(true);
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMounted(true);
      }
    };

    window.addEventListener("open-command-palette", onOpenEvent);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("open-command-palette", onOpenEvent);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mounted]);

  if (!mounted) return null;

  return <LazyCommandPalette initialOpen />;
}
