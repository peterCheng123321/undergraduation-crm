"use client";

import { useState, useEffect } from "react";

export interface ResponsiveState {
  width: number;
  height: number;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isLargeDesktop: boolean;
  orientation: "portrait" | "landscape";
  scaleFactor: number;
  spacingScale: number;
  fontScale: number;
  devicePixelRatio: number;
}

export function useResponsive(): ResponsiveState {
  const [responsiveState, setResponsiveState] = useState<ResponsiveState>({
    width: typeof window !== "undefined" ? window.innerWidth : 1024,
    height: typeof window !== "undefined" ? window.innerHeight : 768,
    isMobile: false,
    isTablet: false,
    isDesktop: true,
    isLargeDesktop: false,
    orientation: "landscape",
    scaleFactor: 1,
    spacingScale: 1,
    fontScale: 1,
    devicePixelRatio: typeof window !== "undefined" ? window.devicePixelRatio : 1,
  });

  useEffect(() => {
    const updateResponsiveState = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const orientation = height > width ? "portrait" : "landscape";

      // Determine device type
      const isMobile = width <= 640;
      const isTablet = width > 640 && width <= 1024;
      const isDesktop = width > 1024 && width <= 1440;
      const isLargeDesktop = width > 1440;

      // Calculate scaling factors
      let scaleFactor = 1;
      let spacingScale = 1;
      let fontScale = 1;

      if (isMobile) {
        scaleFactor = 0.8;
        spacingScale = 0.75;
        fontScale = 0.9;
      } else if (isTablet) {
        scaleFactor = 0.9;
        spacingScale = 0.85;
        fontScale = 0.95;
      } else if (isDesktop) {
        scaleFactor = 1;
        spacingScale = 0.95;
        fontScale = 1;
      } else if (isLargeDesktop) {
        scaleFactor = 1.05;
        spacingScale = 1;
        fontScale = 1.025;
      }

      setResponsiveState({
        width,
        height,
        isMobile,
        isTablet,
        isDesktop,
        isLargeDesktop,
        orientation,
        scaleFactor,
        spacingScale,
        fontScale,
        devicePixelRatio: window.devicePixelRatio,
      });
    };

    // Initial update
    updateResponsiveState();

    // Add event listeners
    window.addEventListener("resize", updateResponsiveState);
    window.addEventListener("orientationchange", updateResponsiveState);

    // Cleanup
    return () => {
      window.removeEventListener("resize", updateResponsiveState);
      window.removeEventListener("orientationchange", updateResponsiveState);
    };
  }, []);

  return responsiveState;
}

// Hook for manual scaling controls
export function useResponsiveControls() {
  const [customScale, setCustomScale] = useState(1);
  const [customSpacing, setCustomSpacing] = useState(1);
  const [customFontSize, setCustomFontSize] = useState(1);

  useEffect(() => {
    // Apply custom scaling to CSS variables
    document.documentElement.style.setProperty("--scale-factor", customScale.toString());
    document.documentElement.style.setProperty("--spacing-scale", customSpacing.toString());
    document.documentElement.style.setProperty("--font-scale", customFontSize.toString());
  }, [customScale, customSpacing, customFontSize]);

  return {
    customScale,
    customSpacing,
    customFontSize,
    setCustomScale,
    setCustomSpacing,
    setCustomFontSize,
    reset: () => {
      setCustomScale(1);
      setCustomSpacing(1);
      setCustomFontSize(1);
    },
  };
}

// Hook for touch detection
export function useTouchDevice() {
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const checkTouchDevice = () => {
      const hasTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
      const hasCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
      setIsTouchDevice(hasTouch || hasCoarsePointer);
    };

    checkTouchDevice();
    window.addEventListener("resize", checkTouchDevice);

    return () => window.removeEventListener("resize", checkTouchDevice);
  }, []);

  return isTouchDevice;
}


