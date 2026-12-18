"use client";

import { useEffect, useRef } from "react";

function setupFigureViewer(dialog: HTMLDialogElement) {
  if (!dialog.showModal) return;
  const stage = dialog.querySelector<HTMLElement>(".figure-stage")!;
  const controller = new AbortController();
  const options = { signal: controller.signal };
  let dragged = false;

  function open(event: MouseEvent) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>(".publication-image-link");
    if (!link) return;
    event.preventDefault();

    // Keep the thumbnail visible until this particular original is ready.
    const thumb = link.querySelector("img")!;
    const preview = new Image();
    preview.alt = thumb.alt;
    preview.src = thumb.src;
    stage.replaceChildren(preview);
    dialog.showModal();

    const original = new Image();
    original.alt = thumb.alt;
    original.draggable = false;
    original.onload = () => preview.replaceWith(original);
    original.src = link.href;
  }

  function zoom(width = 0, point?: MouseEvent) {
    const image = stage.querySelector("img");
    if (!image?.naturalWidth) return;
    const previous = image.getBoundingClientRect();
    const x = point?.clientX ?? dialog.clientWidth / 2;
    const y = point?.clientY ?? dialog.clientHeight / 2;

    // The CSS limits give us the fitted size for this screen and image.
    stage.removeAttribute("data-zoomed");
    image.style.width = "";
    if (width <= image.getBoundingClientRect().width + 1) return;
    stage.setAttribute("data-zoomed", "");
    image.style.width = Math.min(width, 2 * image.naturalWidth) + "px";

    // Anchor a detail under the pointer as the image expands.
    const next = stage.getBoundingClientRect();
    stage.scrollLeft = (x - previous.left) / previous.width * image.width - (x - next.left);
    stage.scrollTop = (y - previous.top) / previous.height * image.height - (y - next.top);
  }

  dialog.closest("section")!.addEventListener("click", open, options);
  dialog.addEventListener("close", () => {
    if (dialog.open) return;
    stage.removeAttribute("data-zoomed");
    stage.replaceChildren();
  }, options);
  dialog.addEventListener("keydown", event => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const image = stage.querySelector("img");
    if (!image) return;
    if (event.key === "+" || event.key === "=") zoom(image.width * 1.5);
    if (event.key === "-") zoom(image.width / 1.5);
    if (event.key === "0") zoom();
  }, options);

  // Touch devices pan the scrollable stage natively.
  let drag: { x: number; y: number } | null = null;
  stage.addEventListener("pointerdown", event => {
    dragged = false;
    if (!stage.hasAttribute("data-zoomed") || event.pointerType !== "mouse" || event.button !== 0) return;
    drag = { x: event.clientX + stage.scrollLeft, y: event.clientY + stage.scrollTop };
    stage.setPointerCapture(event.pointerId);
  }, options);
  stage.addEventListener("pointermove", event => {
    if (!drag) return;
    const left = drag.x - event.clientX;
    const top = drag.y - event.clientY;
    if (!dragged && Math.hypot(left - stage.scrollLeft, top - stage.scrollTop) < 4) return;
    dragged = true;
    stage.scrollTo(left, top);
  }, options);
  stage.addEventListener("lostpointercapture", () => { drag = null; }, options);
  stage.addEventListener("click", event => {
    const image = stage.querySelector("img");
    if (dragged || !image) return;
    const detailWidth = image.width < image.naturalWidth * 0.8 ? image.naturalWidth : 2 * image.naturalWidth;
    zoom(stage.hasAttribute("data-zoomed") ? 0 : detailWidth, event);
  }, options);

  return () => controller.abort();
}

export function FigureViewer() {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => setupFigureViewer(dialog.current!), []);

  return (
    <dialog ref={dialog} className="figure-viewer" aria-label="Enlarged figure">
      <form method="dialog"><button aria-label="Close figure" /></form>
      <div className="figure-stage" tabIndex={0} role="group" aria-label="Click to zoom, drag or scroll to pan. Press Escape to close." />
    </dialog>
  );
}
