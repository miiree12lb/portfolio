import { useLocation } from "react-router-dom";

/* The site in two languages: English at /…, Catalan at /ca/….
   Texts live next to each other in the components: t("English", "Català").
   Case studies have a `ca` block with the translated fields (see caseStudies.js),
   and page titles and descriptions are in seo.json under "en" and "ca". */

export const LANGS = ["en", "ca"];
export const LOCALES = { en: "en-GB", ca: "ca-ES" };

export const langFromPath = (pathname) =>
    pathname === "/ca" || pathname.startsWith("/ca/") ? "ca" : "en";

// "/ca/projects" → "/projects"
export const stripLang = (pathname) =>
    langFromPath(pathname) === "ca" ? pathname.slice(3) || "/" : pathname;

// ("/projects", "ca") → "/ca/projects"
export const withLang = (path, lang) => {
    if (lang !== "ca") return path;
    return path === "/" ? "/ca" : `/ca${path}`;
};

export function useLang() {
    return langFromPath(useLocation().pathname);
}

// const t = useT();  t("Projects", "Projectes")
export function useT() {
    const lang = useLang();
    return (en, ca) => (lang === "ca" && ca !== undefined ? ca : en);
}

// const lp = useLocalePath();  <Link to={lp("/projects")}>
export function useLocalePath() {
    const lang = useLang();
    return (path) => withLang(path, lang);
}

// The visitor's saved choice, or null if they haven't picked one
export function savedLang() {
    try {
        const v = localStorage.getItem("lang");
        return LANGS.includes(v) ? v : null;
    } catch (e) {
        return null;
    }
}

export function saveLang(lang) {
    try { localStorage.setItem("lang", lang); } catch (e) { /* storage unavailable */ }
}

// First visit: Catalan if the browser prefers it, English otherwise
export function browserLang() {
    const list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"]);
    const first = list.find((l) => /^(ca|en)\b/i.test(l)) || "en";
    return first.toLowerCase().startsWith("ca") ? "ca" : "en";
}
