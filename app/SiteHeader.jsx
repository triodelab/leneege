"use client";

import { useEffect, useRef, useState } from "react";

export default function SiteHeader({ path = "/" }) {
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

  return (
    <header className={sticky ? "leneege-navigation leneege-navigation-is-sticky" : "leneege-navigation"} onBlur={closeAfterFocusLeaves}>
      <div className={"leneege-navigation-shell"}>
        <button className={"leneege-navigation-toggle"} type={"button"} aria-controls={"leneege-navigation-mobile-menu"} aria-expanded={open} ref={toggle} onClick={() => setOpen((previous) => !previous)}>
          <span className={"screen-reader-text"}>{open ? "Luk menu" : "Åbn menu"}</span>
          <span aria-hidden={"true"} />
          <span aria-hidden={"true"} />
          <span aria-hidden={"true"} />
        </button>
        <nav className={"leneege-navigation-desktop"} aria-label={"Hovedmenu"}>
          <ul className={"leneege-navigation-menu"}>
            <li className={path === "/" ? "current-menu-item" : undefined}>
              <a href={"/"} aria-current={path === "/" ? "page" : undefined}>{"Forside"}</a>
            </li>
            <li className={path === "/ydelser/" ? "menu-item-has-children current-menu-item" : "menu-item-has-children"}>
              <a href="/ydelser/" aria-current={path === "/ydelser/" ? "page" : undefined}>{"Ydelser"}</a>
              <ul className={"leneege-navigation-submenu-list leneege-navigation-submenu"}>
                <li className={path === "/ydelser/" ? "current-menu-item" : undefined}>
                  <a href="/ydelser/" aria-current={path === "/ydelser/" ? "page" : undefined}>{"Alle ydelser"}</a>
                </li>
                <li>
                  <a href="/ydelser/kropsterapi/" aria-current={path === "/ydelser/kropsterapi/" ? "page" : undefined}>{"Stress, angst og uro"}</a>
                </li>
                <li>
                  <a href="/ydelser/traumeterapi/" aria-current={path === "/ydelser/traumeterapi/" ? "page" : undefined}>{"Traumeterapi"}</a>
                </li>
                <li>
                  <a href="/ydelser/se-terapi/" aria-current={path === "/ydelser/se-terapi/" ? "page" : undefined}>{"SE-terapi"}</a>
                </li>
                <li>
                  <a href="/ydelser/smertebehandling/" aria-current={path === "/ydelser/smertebehandling/" ? "page" : undefined}>{"Smerter"}</a>
                </li>
                <li>
                  <a href="/ydelser/ptsd-behandling/" aria-current={path === "/ydelser/ptsd-behandling/" ? "page" : undefined}>{"PTSD og kompleks PTSD"}</a>
                </li>
                <li>
                  <a href="/ydelser/egenterapi/" aria-current={path === "/ydelser/egenterapi/" ? "page" : undefined}>{"Egenterapi for terapeuter og psykologer"}</a>
                </li>
              </ul>
            </li>
            <li>
              <a href={"https://vanloese-kropsterapi.planway.com/"} target={"_blank"} rel={"noopener noreferrer"}>{"Book en tid"}</a>
            </li>
            <li className={path === "/priser/" ? "current-menu-item" : undefined}>
              <a href="/priser/" aria-current={path === "/priser/" ? "page" : undefined}>{"Priser"}</a>
            </li>
            <li className={path === "/om-mig/" ? "current-menu-item" : undefined}>
              <a href="/om-mig/" aria-current={path === "/om-mig/" ? "page" : undefined}>{"Om mig"}</a>
            </li>
            <li className={path === "/blog/" ? "current-menu-item" : undefined}>
              <a href="/blog/" aria-current={path === "/blog/" ? "page" : undefined}>{"Blog"}</a>
            </li>
            <li className={path === "/kontakt/" ? "current-menu-item" : undefined}>
              <a href="/kontakt/" aria-current={path === "/kontakt/" ? "page" : undefined}>{"Kontakt"}</a>
            </li>
          </ul>
        </nav>
      </div>
      <nav id={"leneege-navigation-mobile-menu"} className={"leneege-navigation-mobile"} aria-label={"Mobilmenu"} hidden={!open}>
        <div className={"leneege-navigation-shell"}>
          <ul className={"leneege-navigation-mobile-list"}>
            <li className={path === "/" ? "current-menu-item" : undefined}>
              <a href={"/"} aria-current={path === "/" ? "page" : undefined}>{"Forside"}</a>
            </li>
            <li className={path === "/ydelser/" ? "menu-item-has-children current-menu-item" : "menu-item-has-children"}>
              <a href="/ydelser/" aria-current={path === "/ydelser/" ? "page" : undefined}>{"Ydelser"}</a>
              <ul className={"leneege-navigation-submenu-list leneege-navigation-submenu"}>
                <li className={path === "/ydelser/" ? "current-menu-item" : undefined}>
                  <a href="/ydelser/" aria-current={path === "/ydelser/" ? "page" : undefined}>{"Alle ydelser"}</a>
                </li>
                <li>
                  <a href="/ydelser/kropsterapi/" aria-current={path === "/ydelser/kropsterapi/" ? "page" : undefined}>{"Stress, angst og uro"}</a>
                </li>
                <li>
                  <a href="/ydelser/traumeterapi/" aria-current={path === "/ydelser/traumeterapi/" ? "page" : undefined}>{"Traumeterapi"}</a>
                </li>
                <li>
                  <a href="/ydelser/se-terapi/" aria-current={path === "/ydelser/se-terapi/" ? "page" : undefined}>{"SE-terapi"}</a>
                </li>
                <li>
                  <a href="/ydelser/smertebehandling/" aria-current={path === "/ydelser/smertebehandling/" ? "page" : undefined}>{"Smerter"}</a>
                </li>
                <li>
                  <a href="/ydelser/ptsd-behandling/" aria-current={path === "/ydelser/ptsd-behandling/" ? "page" : undefined}>{"PTSD og kompleks PTSD"}</a>
                </li>
                <li>
                  <a href="/ydelser/egenterapi/" aria-current={path === "/ydelser/egenterapi/" ? "page" : undefined}>{"Egenterapi for terapeuter og psykologer"}</a>
                </li>
              </ul>
            </li>
            <li>
              <a href={"https://vanloese-kropsterapi.planway.com/"} target={"_blank"} rel={"noopener noreferrer"}>{"Book en tid"}</a>
            </li>
            <li className={path === "/priser/" ? "current-menu-item" : undefined}>
              <a href="/priser/" aria-current={path === "/priser/" ? "page" : undefined}>{"Priser"}</a>
            </li>
            <li className={path === "/om-mig/" ? "current-menu-item" : undefined}>
              <a href="/om-mig/" aria-current={path === "/om-mig/" ? "page" : undefined}>{"Om mig"}</a>
            </li>
            <li className={path === "/blog/" ? "current-menu-item" : undefined}>
              <a href="/blog/" aria-current={path === "/blog/" ? "page" : undefined}>{"Blog"}</a>
            </li>
            <li className={path === "/kontakt/" ? "current-menu-item" : undefined}>
              <a href="/kontakt/" aria-current={path === "/kontakt/" ? "page" : undefined}>{"Kontakt"}</a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
