"use client";

import { useEffect } from "react";

const cookieBotId = process.env.NEXT_PUBLIC_COOKIEBOT_ID || "";
const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || "zaimznemva";
const storageKey = "leneege-cookie-preferences-v2";

// Limit measurement to general pages: treatment pages and forms can reveal health interests.
const measurablePaths = new Set(["/", "/om-mig/", "/priser/", "/ydelser/"]);

export default function Analytics() {
  useEffect(() => {
    let loaded = window.__leneegeAnalyticsLoaded === true;
    const enabled = process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_ANALYTICS_IN_DEV === "true";
    const path = window.location.pathname.replace(/\/?$/, "/");
    const measurable = enabled && measurablePaths.has(path);

    function setConsent(statistics) {
      const granted = statistics === true && measurable;
      if (gaId) window[`ga-disable-${gaId}`] = !granted;
      if (!granted) {
        if (window.gtag) window.gtag("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
        if (window.clarity && loaded) {
          window.clarity("consentv2", { analytics_Storage: "denied", ad_Storage: "denied" });
          window.clarity("consent", false);
        }
        return;
      }

      if (gaId && /^G-[A-Z0-9]+$/i.test(gaId)) {
        window.dataLayer = window.dataLayer || [];
        window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
        if (!loaded) {
          window.gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
        }
        window.gtag("consent", "update", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
        if (!loaded) {
          window.gtag("js", new Date());
          window.gtag("config", gaId, {
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
            page_location: window.location.origin + window.location.pathname,
            page_referrer: document.referrer ? new URL(document.referrer).origin : "",
          });
          const script = document.createElement("script");
          script.async = true;
          script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
          document.head.appendChild(script);
        }
      }
      if (clarityId && /^[a-z0-9]+$/i.test(clarityId)) {
        if (!loaded) {
          window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
          window.clarity("consentv2", { analytics_Storage: "granted", ad_Storage: "denied" });
          const script = document.createElement("script");
          script.async = true;
          script.src = `https://www.clarity.ms/tag/${encodeURIComponent(clarityId)}`;
          document.head.appendChild(script);
        } else {
          window.clarity?.("consentv2", { analytics_Storage: "granted", ad_Storage: "denied" });
        }
      }
      loaded = true;
      window.__leneegeAnalyticsLoaded = true;
    }

    function onFallbackConsent(event) { setConsent(event.detail?.Analytisk === true); }
    function onCookiebotConsent() { setConsent(window.Cookiebot?.consent?.statistics === true); }
    window.addEventListener("leneege-consent-change", onFallbackConsent);
    window.addEventListener("CookiebotOnConsentReady", onCookiebotConsent);
    window.addEventListener("CookiebotOnAccept", onCookiebotConsent);
    window.addEventListener("CookiebotOnDecline", onCookiebotConsent);

    if (cookieBotId) {
      onCookiebotConsent();
      if (!document.getElementById("Cookiebot")) {
        const script = document.createElement("script");
        script.id = "Cookiebot";
        script.src = "https://consent.cookiebot.com/uc.js";
        script.dataset.cbid = cookieBotId;
        script.dataset.blockingmode = "manual";
        document.head.appendChild(script);
      }
    } else {
      try { setConsent(JSON.parse(localStorage.getItem(storageKey) || "null")?.Analytisk === true); }
      catch { setConsent(false); }
    }

    return () => {
      window.removeEventListener("leneege-consent-change", onFallbackConsent);
      window.removeEventListener("CookiebotOnConsentReady", onCookiebotConsent);
      window.removeEventListener("CookiebotOnAccept", onCookiebotConsent);
      window.removeEventListener("CookiebotOnDecline", onCookiebotConsent);
    };
  }, []);
  return null;
}
