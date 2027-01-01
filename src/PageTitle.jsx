import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import pages from "./seo.json";
import { getCaseStudy, localizeStudy } from "./caseStudies.js";
import { langFromPath, stripLang } from "./i18n.js";

// Keeps the browser tab title and description in sync with the current page, in its language.
// (The build also writes these into a separate HTML file per page, for link previews.)
export default function PageTitle() {
    const { pathname } = useLocation();

    useEffect(() => {
        const lang = langFromPath(pathname);
        const path = stripLang(pathname).replace(/\/+$/, "") || "/";
        const texts = pages[lang];
        let meta = texts[path];

        const caseStudyMatch = path.match(/^\/projects\/([^/]+)$/);
        if (caseStudyMatch) {
            const found = getCaseStudy(caseStudyMatch[1]);
            if (found) {
                const cs = localizeStudy(found, lang);
                meta = { title: `${cs.title} | Mireia Lopez Bruch`, description: cs.tagline };
            }
        }

        meta = meta || texts["/"];
        document.title = meta.title;
        document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
    }, [pathname]);

    return null;
}
