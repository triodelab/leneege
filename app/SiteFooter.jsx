import { CookieSettingsButton } from "./CookieConsent";

export default function SiteFooter() {
  return (
    <footer className={"leneege-site-footer"} aria-label={"Footer"}>
      <div className={"leneege-footer-shell"}>
        <section className={"leneege-footer-column"} aria-labelledby={"leneege-footer-services"}>
          <h2 id={"leneege-footer-services"}>{"ydelser"}</h2>
          <ul className={"leneege-footer-list"}>
            <li>
              <a href={"/ydelser/kropsterapi/"}>{"Kropsterapi"}</a>
            </li>
            <li>
              <a href={"/ydelser/se-terapi/"}>{"SE-terapi"}</a>
            </li>
            <li>
              <a href={"/ydelser/traumeterapi/"}>{"Traumeterapi"}</a>
            </li>
            <li>
              <a href={"/ydelser/smertebehandling/"}>{"Smertebehandling"}</a>
            </li>
            <li>
              <a href={"/ydelser/ptsd-behandling/"}>{"PTSD-behandling"}</a>
            </li>
            <li>
              <a href={"/ydelser/egenterapi/"}>{"Egenterapi for terapeuter og psykologer"}</a>
            </li>
          </ul>
        </section>
        <section className={"leneege-footer-column"} aria-labelledby={"leneege-footer-links"}>
          <h2 id={"leneege-footer-links"}>{"links"}</h2>
          <ul className={"leneege-footer-list"}>
            <li>
              <a href={"/om-mig/"}>{"Om mig"}</a>
            </li>
            <li>
              <a href={"/ydelser/"}>{"Ydelser"}</a>
            </li>
            <li>
              <a href={"/priser/"}>{"Priser"}</a>
            </li>
            <li>
              <a href={"/klinikker/"}>{"Klinikker"}</a>
            </li>
            <li>
              <a href={"https://vanloese-kropsterapi.planway.com/"} target={"_blank"} rel={"noopener noreferrer"}>{"Book en tid"}</a>
            </li>
            <li>
              <a href={"/privatlivspolitik/"}>{"Privatlivspolitik"}</a>
            </li>
          </ul>
          <div className={"leneege-footer-social"} aria-label={"Følg Lene Ege"}>
            <a href={"https://www.instagram.com/leneege7/?hl=da"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Instagram"}>
              <span aria-hidden={"true"}>{"ig"}</span>
            </a>
            <a href={"https://www.facebook.com/kropsterapi.leneege"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Facebook"}>
              <span aria-hidden={"true"}>{"f"}</span>
            </a>
            <a href={"https://www.linkedin.com/in/lene-ege-b82b1a35"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"LinkedIn"}>
              <span aria-hidden={"true"}>{"in"}</span>
            </a>
          </div>
        </section>
        <section className={"leneege-footer-column leneege-footer-contact"} aria-labelledby={"leneege-footer-contact"}>
          <h2 id={"leneege-footer-contact"}>{"Kontakt"}</h2>
          <ul className={"leneege-footer-list"}>
            <li>
              <a href={"tel:+4527509262"}>{"+45 27 50 92 62"}</a>
            </li>
            <li>
              <a href={"mailto:lene@vanloesekropsterapi.dk"}>{"lene@vanloesekropsterapi.dk"}</a>
            </li>
            <li>
              <a href={"https://www.google.com/maps/place/Jernbane+All%C3%A9+34,+2720+Vanl%C3%B8se"} target={"_blank"} rel={"noopener noreferrer"}>{"Vanløse Kropsterapi"}<br />{"Jernbane Allé 34, st."}<br />{"2720 Vanløse"}</a>
            </li>
          </ul>
        </section>
      </div>
      <div className={"leneege-footer-bottom"}>
        <div className={"leneege-footer-bottom-shell"}>
          <span>{"© 2026 Kropsterapeut Lene Ege"}</span>
          <span>{"Alle rettigheder forbeholdes"}</span>
          <CookieSettingsButton />
        </div>
      </div>
    </footer>
  );
}
