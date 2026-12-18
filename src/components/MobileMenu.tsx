"use client";

import { useRef, type ReactNode } from "react";

// Native disclosure and anchors are usable even while the JS bundle is loading.
export function MobileMenu({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);

  function close() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <details className="mobile-menu" ref={menu}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menu.current?.open) {
          close();
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <summary ref={toggle} aria-label="Navigation menu">
        <span /><span /><span />
      </summary>
      <div className="mobile-links" onClick={close}>{children}</div>
    </details>
  );
}
