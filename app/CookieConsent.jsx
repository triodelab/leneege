"use client";

import { useEffect, useRef, useState } from "react";
import copy from "./consent-copy.json";

const key = "leneege-cookie-preferences-v2";
const cookieBotId = process.env.NEXT_PUBLIC_COOKIEBOT_ID || "";

export function CookieSettingsButton() {
  return <button type="button" className="cookie-settings-link" onClick={() => {
    if (cookieBotId) window.Cookiebot?.renew();
    else window.dispatchEvent(new Event("leneege-open-cookie-settings"));
  }}>Cookieindstillinger</button>;
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const dialog = useRef(null);

  useEffect(() => {
    if (cookieBotId) return;
    try { setVisible(!localStorage.getItem(key)); }
    catch { setVisible(true); }
    const open = () => {
      try {
        const saved = JSON.parse(localStorage.getItem(key) || "null");
        if (saved) for (const [name] of copy.categories) {
          const input = dialog.current?.querySelector("form")?.elements.namedItem(name);
          if (input && name !== "Nødvendige") input.checked = saved[name] === true;
        }
      } catch { /* Keep the default choices when storage cannot be read. */ }
      dialog.current?.showModal();
    };
    window.addEventListener("leneege-open-cookie-settings", open);
    return () => window.removeEventListener("leneege-open-cookie-settings", open);
  }, []);

  function save(mode) {
    const choices = Object.fromEntries(new FormData(dialog.current.querySelector("form")));
    const preferences = Object.fromEntries(copy.categories.map(([name]) =>
      [name, name === "Nødvendige" || mode === "all" || (mode === "selection" && Boolean(choices[name]))]
    ));
    try { localStorage.setItem(key, JSON.stringify(preferences)); }
    catch { /* Apply the choice for this page even if storage is unavailable. */ }
    window.dispatchEvent(new CustomEvent("leneege-consent-change", { detail: preferences }));
    if (dialog.current.open) dialog.current.close();
    setVisible(false);
  }

  if (cookieBotId) return null;
  return (
    <>
      {visible && (
        <aside id="cookie-law-info-bar" aria-label="Cookieindstillinger">
          <p className="cookie-message-desktop">{copy.message} Google Analytics og Microsoft Clarity bruges kun med dit samtykke.</p>
          <p className="cookie-message-mobile">Vi bruger nødvendige cookies. Med dit samtykke bruger vi også Google Analytics og Microsoft Clarity til statistik. Vælg, hvilke cookies du vil tillade.</p>
          <div className="cookie-actions">
            <button type="button" onClick={() => save("necessary")}>Afvis valgfrie</button>
            <button type="button" aria-label="Cookieindstillinger" onClick={() => window.dispatchEvent(new Event("leneege-open-cookie-settings"))}><span className="cookie-message-desktop">Cookie indstillinger</span><span className="cookie-message-mobile">Indstillinger</span></button>
            <button type="button" className="cookie-accept" onClick={() => save("all")}>Accepter Alle</button>
          </div>
        </aside>
      )}
      <dialog className="cookie-dialog" ref={dialog} aria-labelledby="cookie-heading">
        <form onSubmit={(event) => { event.preventDefault(); save("selection"); }}>
          <button className="cookie-close" type="button" aria-label="Luk" onClick={() => dialog.current.close()}>×</button>
          <h2 id="cookie-heading">Privatlivsoverblik</h2>
          <p>{copy.overview} Google Analytics og Microsoft Clarity er analytiske tjenester. <a href="/privatlivspolitik/">Læs privatlivspolitikken</a>.</p>
          {copy.categories.map(([name, description]) => (
            <div className="cookie-category" key={name}>
              <details><summary>{name}</summary><p>{description}</p></details>
              <input type="checkbox" name={name} aria-label={name}
                defaultChecked={name === "Nødvendige"} disabled={name === "Nødvendige"} />
            </div>
          ))}
          <button className="cookie-accept" type="submit">GEM &amp; ACCEPTÈR</button>
        </form>
      </dialog>
    </>
  );
}
