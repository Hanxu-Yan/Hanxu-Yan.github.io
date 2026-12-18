"use client";

import { useEffect, useState } from "react";
import { MobileMenu } from "./MobileMenu";

type SectionLink = { id: string; label: string };

function watchSections(onChange: (id: string) => void) {
  const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
  const header = document.querySelector("header");
  if (!sections.length) return;

  let frame = 0;
  let current = "";
  let requested = location.hash.slice(1);
  let wasAtEnd = false;

  function update() {
    frame = 0;
    const headerHeight = header?.offsetHeight ?? 0;
    const marker = Math.max(headerHeight + 48, window.innerHeight * 0.32);
    const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    if (wasAtEnd && !atEnd) requested = "";
    wasAtEnd = atEnd;

    let active = sections[0];
    if (atEnd) {
      // Short final sections can share the same scroll position. Honor the clicked anchor.
      active = sections.find(section => section.id === requested && section.getBoundingClientRect().top >= headerHeight - 1)
        ?? sections[sections.length - 1];
    } else if (window.scrollY > 0) {
      for (const section of sections) {
        if (section.getBoundingClientRect().top > marker) break;
        active = section;
      }
    }

    if (active.id !== current) {
      current = active.id;
      onChange(current);
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function readHash() {
    requested = location.hash.slice(1);
    schedule();
  }

  // Repeated clicks on the same fragment don't generate another hashchange.
  function followLink(event: MouseEvent) {
    if (!(event.target instanceof Element) || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (link) {
      requested = link.hash.slice(1);
      schedule();
    }
  }

  update();
  const observer = new ResizeObserver(schedule);
  observer.observe(document.body);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("hashchange", readHash);
  header?.addEventListener("click", followLink);
  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    window.removeEventListener("hashchange", readHash);
    header?.removeEventListener("click", followLink);
    cancelAnimationFrame(frame);
  };
}

export function Navigation({ items }: { items: SectionLink[] }) {
  const [active, setActive] = useState("");
  useEffect(() => watchSections(setActive), []);

  const links = items.map(({ id, label }) => (
    <a key={id} className="nav-item" href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>
  ));
  return (
    <nav aria-label="Main navigation">
      <div className="desktop-links">{links}</div>
      <MobileMenu>{links}</MobileMenu>
    </nav>
  );
}
