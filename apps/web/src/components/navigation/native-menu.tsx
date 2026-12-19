"use client";
import type { ReactNode } from "react";
import { useRef } from "react";
import styles from "./site-chrome.module.css";
/** Keep native disclosure and links as the no-JS fallback. Escape closes and restores focus. */
export function NativeMenu({ children }: { children: ReactNode }) {
  const ref=useRef<HTMLDetailsElement>(null);
  return <details ref={ref} className={styles.menu} onKeyDown={event=>{
    if(event.key==="Escape" && ref.current?.open){
      event.preventDefault();
      ref.current.open=false;
      ref.current.querySelector("summary")?.focus();
    }
  }}>
    <summary aria-label="قائمة ثرا">القائمة <span aria-hidden="true">≡</span></summary>
    <nav aria-label="جميع صفحات ثرا">{children}</nav>
  </details>;
}
