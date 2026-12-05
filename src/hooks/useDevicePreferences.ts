"use client";

import { useEffect, useState } from "react";

export function useDevicePreferences() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchQuery = window.matchMedia("(pointer: coarse)");

    const updatePreferences = () => {
      setPrefersReducedMotion(motionQuery.matches);
      setIsTouchDevice(touchQuery.matches || "ontouchstart" in window);
    };

    updatePreferences();

    motionQuery.addEventListener("change", updatePreferences);
    touchQuery.addEventListener("change", updatePreferences);

    return () => {
      motionQuery.removeEventListener("change", updatePreferences);
      touchQuery.removeEventListener("change", updatePreferences);
    };
  }, []);

  return { prefersReducedMotion, isTouchDevice };
}