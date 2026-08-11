"use client";

import { useEffect } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "/doctor-docs";

export function ServiceWorkerRegistration() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      const swUrl = new URL("sw.js", `${window.location.origin}${basePath}/`).toString();

      navigator.serviceWorker.register(swUrl).catch((error) => {
        console.error("Service worker registration failed", error);
      });
    }
  }, []);

  return null;
}
