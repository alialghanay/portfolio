"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";

// The CSS reduced-motion rule in globals.css only covers CSS animations;
// framer-motion drives transforms from JS, so it has to opt in separately.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  // Turns off the fallback in globals.css that reveals content without JS.
  useEffect(() => {
    document.documentElement.dataset.hydrated = "";
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
