"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll reveal, used across the whole site so every page feels the same.
 *
 * Timing lives in one place: 500ms, ease-out, with an optional stagger so a list's
 * items arrive one after another. The rules are in `globals.css` (`.reveal` /
 * `.reveal-in`), and the reduced-motion block there cancels them for anyone who asks
 * for less movement.
 *
 * Nothing is hidden until this component's effect runs and sets `data-reveal` on
 * <html>. That flag is what arms the CSS, so with JavaScript off the page renders
 * normally instead of staying blank.
 */
export function Reveal({
  as: Tag = "div",
  stagger = 0,
  first = false,
  className = "",
  children,
  ...rest
}: {
  as?: "div" | "section" | "article" | "ul" | "ol" | "li";
  /** Milliseconds between children. 0 reveals the whole block at once. */
  stagger?: number;
  /** Above-the-fold content: reveal on mount instead of waiting to be scrolled to. */
  first?: boolean;
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Reduced motion: show everything at once and never hide anything, so there is
    // no fade, no slide and no waiting for a scroll. The CSS already does this; not
    // arming the reveal flag at all is the belt-and-braces version.
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) {
      node.classList.add("reveal-in");
      return;
    }

    // Arm the CSS only now, so content is never hidden without JavaScript.
    document.documentElement.setAttribute("data-reveal", "");

    if (stagger > 0) {
      Array.from(node.children).forEach((child, i) => {
        (child as HTMLElement).style.setProperty("--reveal-delay", `${i * stagger}ms`);
      });
    }

    const show = () => node.classList.add("reveal-in");

    if (first || typeof IntersectionObserver === "undefined") {
      // One frame later, so the browser paints the hidden state and the transition runs.
      const id = requestAnimationFrame(show);
      return () => cancelAnimationFrame(id);
    }

    // If the setting is switched on while the page is open, reveal immediately.
    const onPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) node.classList.add("reveal-in");
    };
    query.addEventListener("change", onPreferenceChange);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("reveal-in");
          observer.unobserve(entry.target);
        }
      },
      // Begin just before the element is fully on screen so it never pops in late.
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      query.removeEventListener("change", onPreferenceChange);
    };
  }, [stagger, first]);

  return (
    <Tag ref={ref as never} className={`reveal ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
