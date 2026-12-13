"use client";
import { createPortal } from "react-dom";
import type { ReactNode, RefObject } from "react";

/**
 * Renders a floating list or calendar outside the panel that holds its field.
 * Glass panels move slightly with depth, and anything fixed inside them is measured from the panel, not the screen,
 * which pushed our lists out of place. At the top level they sit where the field is. Inside a pop-up dialog (which
 * draws above everything) the list goes into that dialog so it stays visible.
 */
export function Float({ anchor, children }: { anchor: RefObject<HTMLElement | null>; children: ReactNode }) {
  const host = anchor.current?.closest("dialog") ?? document.body;
  return createPortal(children, host);
}
