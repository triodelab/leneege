"use client";

import { useEffect, useRef, useState } from "react";
import { bookingHref } from "./booking";
import { defaultNavigation } from "../cms/navigation.js";

export default function SiteHeader({ path = "/", navigation }) {
  const [open, setOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const toggle = useRef(null);

  useEffect(() => {
    let previousSticky;
    const update = () => {
      const nextSticky = window.scrollY > 20;
      if (nextSticky !== previousSticky) {
        previousSticky = nextSticky;
        setSticky(nextSticky);
      }
    };
    const desktop = window.matchMedia("(min-width: 781px)");
    const reset = (event) => { if (event.matches) setOpen(false); };
    update();
    window.addEventListener("scroll", update, { passive: true });
    desktop.addEventListener("change", reset);
    return () => {
      window.removeEventListener("scroll", update);
      desktop.removeEventListener("change", reset);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event) => {
      if (event.key !== "Escape" || event.defaultPrevented || document.querySelector("dialog[open]")) return;
      event.preventDefault();
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [open]);

  function closeAfterFocusLeaves(event) {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }

  const items = navigation?.items?.length ? navigation.items : defaultNavigation;
  const fontSize = Number(navigation?.fontSize);
  function menu() {
    return items.map((item, index) => {
      const current = item.href === path;
      const children = item.children || [];
      const classes = [current && "current-menu-item", children.length > 0 && "menu-item-has-children"].filter(Boolean).join(" ") || undefined;
      const link = (entry) => <a href={bookingHref(entry.href)} aria-current={bookingHref(entry.href) === path ? "page" : undefined} target={entry.newWindow && bookingHref(entry.href) === entry.href ? "_blank" : undefined} rel={entry.newWindow && bookingHref(entry.href) === entry.href ? "noopener noreferrer" : undefined}>{entry.label}</a>;
      return <li key={item.id || `${item.href}-${index}`} className={classes}>
        {link(item)}
        {children.length > 0 && <ul className="leneege-navigation-submenu-list leneege-navigation-submenu">{children.map((child, i) => <li key={child.id || `${child.href}-${i}`} className={child.href === path ? "current-menu-item" : undefined}>{link(child)}</li>)}</ul>}
      </li>;
    });
  }

  return (
    <header className={sticky ? "leneege-navigation leneege-navigation-is-sticky" : "leneege-navigation"} onBlur={closeAfterFocusLeaves} style={fontSize >= 10 && fontSize <= 22 ? { "--navigation-font-size": `${fontSize}px` } : undefined}>
      <div className="leneege-navigation-shell">
        <button className="leneege-navigation-toggle" type="button" aria-controls="leneege-navigation-mobile-menu" aria-expanded={open} ref={toggle} onClick={() => setOpen((previous) => !previous)}>
          <span className="screen-reader-text">{open ? "Luk menu" : "Åbn menu"}</span>
          <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />
        </button>
        <nav className="leneege-navigation-desktop" aria-label="Hovedmenu"><ul className="leneege-navigation-menu">{menu()}</ul></nav>
      </div>
      <nav id="leneege-navigation-mobile-menu" className="leneege-navigation-mobile" aria-label="Mobilmenu" hidden={!open}>
        <div className="leneege-navigation-shell"><ul className="leneege-navigation-mobile-list">{menu()}</ul></div>
      </nav>
    </header>
  );
}
