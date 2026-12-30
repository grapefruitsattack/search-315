"use client";

import { useEffect } from "react";

export default function BackNavigationTracker() {
  useEffect(() => {
    const handlePopState = () => {
      const token = Number(
        sessionStorage.getItem("__backNavigationToken") ?? 0
      );

      sessionStorage.setItem(
        "__backNavigationToken",
        String(token + 1)
      );
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  return null;
}