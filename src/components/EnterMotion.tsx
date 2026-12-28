"use client";

import { useEffect } from "react";

/** Plays each `data-enter` element's entrance once, when it scrolls into view. The styles are in
    globals.css and hide nothing until this runs, so the page is complete without JavaScript. */
export default function EnterMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-entered", "");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    document.querySelectorAll("[data-enter]").forEach((element) => observer.observe(element));
    root.setAttribute("data-enter-ready", "");

    return () => {
      observer.disconnect();
      root.removeAttribute("data-enter-ready");
    };
  }, []);

  return null;
}
