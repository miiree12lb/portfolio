import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { langFromPath, stripLang, withLang, saveLang } from "./i18n.js";
import "./css/languageToggle.css";

// EN | CA switch: stays on the same page in the other language and remembers the choice
export default function LanguageToggle() {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const current = langFromPath(pathname);

    const choose = (lang) => {
        saveLang(lang);
        if (lang !== current) navigate(withLang(stripLang(pathname), lang), { viewTransition: true });
    };

    return (
        <div className="lang-switch" role="group" aria-label={current === "ca" ? "Idioma" : "Language"}>
            <button type="button" lang="en" aria-pressed={current === "en"} onClick={() => choose("en")}>
                <span aria-hidden="true">EN</span>
                <span className="visually-hidden">English</span>
            </button>
            <button type="button" lang="ca" aria-pressed={current === "ca"} onClick={() => choose("ca")}>
                <span aria-hidden="true">CA</span>
                <span className="visually-hidden">Català</span>
            </button>
        </div>
    );
}
