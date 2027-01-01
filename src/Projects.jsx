import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { visibleCaseStudies, localizeStudy } from "./caseStudies.js";
import { useT, useLang, useLocalePath, LOCALES } from "./i18n.js";
import { titleTransition } from "./motion.js";
import { ExternalLink } from "lucide-react";
import activity from "./activity.json";
import { repoDescriptionsCa } from "./repoDescriptions.js";
import "./css/caseStudy.css";
import "./css/projects.css";

// "Nov – Dec 2026" → "2026", "2025 – Present" → "2025 – now" (in Catalan, "2025 – ara")
function years(period = "", now = "now") {
    const found = period.match(/\b(19|20)\d{2}\b/g) || [];
    if (!found.length) return "";
    const first = found[0];
    const last = found[found.length - 1];
    if (/present|actualitat|ara\b/i.test(period)) return `${first} – ${now}`;
    return first === last ? first : `${first} – ${last}`;
}

// Every technology used, most used first
function allTechnologies(studies) {
    const count = new Map();
    studies.forEach((cs) => cs.stack.forEach((tech) => count.set(tech, (count.get(tech) || 0) + 1)));
    return [...count.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([tech]) => tech);
}

const GITHUB_URL = "https://github.com/miiree12lb";

const formatDate = (iso, lang) =>
    new Date(iso).toLocaleDateString(LOCALES[lang], { day: "numeric", month: "short", year: "numeric" });

export default function Projects() {
    const t = useT();
    const lang = useLang();
    const lp = useLocalePath();
    const studies = useMemo(() => visibleCaseStudies.map((cs) => localizeStudy(cs, lang)), [lang]);
    const technologies = useMemo(() => allTechnologies(studies), [studies]);
    const [tech, setTech] = useState(null);

    const matches = (cs) => !tech || cs.stack.includes(tech);
    const matching = studies.filter(matches);
    const repos = activity.repos ?? [];
    // Repositories that have a case study link to it as well
    const caseStudyFor = (repo) => studies.find((cs) => cs.slug === repo.toLowerCase());

    const chooseTech = (choice) => setTech(tech === choice ? null : choice);

    return (
        <div className="projects-page">
            <header className="projects-header">
                <h1>{t("Personal Projects", "Projectes personals")}</h1>
                <p className="sub-header">{t(
                    "Case studies of projects I've built: the problem, the architecture and the trade-offs.",
                    "Casos d'estudi dels projectes que he fet: el problema, l'arquitectura i els compromisos."
                )}</p>
            </header>

            {studies.length > 0 && (
                <section className="project-index" aria-labelledby="case-studies-title">
                    <h2 id="case-studies-title">{t("Case Studies", "Casos d'estudi")}</h2>

                    <div className="tech-filter" role="group" aria-label={t("Show projects that use a technology", "Mostra els projectes que fan servir una tecnologia")}>
                        {technologies.map((name) => (
                            <button
                                type="button"
                                key={name}
                                className="tech-chip"
                                aria-pressed={tech === name}
                                onClick={() => chooseTech(name)}
                            >
                                {name}
                            </button>
                        ))}
                    </div>
                    <p className="tech-filter-status" aria-live="polite">
                        {tech ? (
                            <>
                                {t(
                                    `${matching.length} of ${studies.length} use ${tech}.`,
                                    `${matching.length} de ${studies.length} fan servir ${tech}.`
                                )}{" "}
                                <button type="button" className="tech-clear" onClick={() => setTech(null)}>
                                    {t("Show all", "Mostrar-los tots")}
                                </button>
                            </>
                        ) : (
                            t("Choose a technology to see where I used it.", "Tria una tecnologia per veure on l'he fet servir.")
                        )}
                    </p>

                    <div className="featured-grid">
                        {studies.map((cs) => {
                            const on = matches(cs);
                            return (
                                <Link
                                    viewTransition
                                    to={lp(`/projects/${cs.slug}`)}
                                    className={`featured-card${on ? "" : " is-dimmed"}`}
                                    key={cs.slug}
                                >
                                    {!cs.published && <span className="cs-draft">{t("Draft", "Esborrany")}</span>}
                                    <span className="card-head">
                                        <h3 style={titleTransition(cs.slug)}>{cs.title}</h3>
                                        <span className="project-years">{years(cs.period, t("now", "ara"))}</span>
                                    </span>
                                    <p>{cs.tagline}</p>
                                    <ul className="cs-stack" aria-label={t("Tech stack", "Tecnologies")}>
                                        {cs.stack.map((name) => (
                                            <li key={name} className={name === tech ? "is-match" : undefined}>{name}</li>
                                        ))}
                                    </ul>
                                    <span className="featured-cta">{t("Read case study", "Llegir el cas d'estudi")}</span>
                                </Link>
                            );
                        })}
                    </div>
                </section>
            )}

            {repos.length > 0 && (
                <section className="home-activity" aria-labelledby="activity-title">
                    <div className="home-featured-header">
                        <h2 id="activity-title">{t("Lately on GitHub", "Darrerament a GitHub")}</h2>
                        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="home-featured-all">
                            {t("All repositories", "Tots els repositoris")} <ExternalLink size={14} />
                        </a>
                    </div>
                    <ol className="activity-list">
                        {repos.map((r) => {
                            const cs = caseStudyFor(r.name);
                            return (
                                <li key={r.name} className="activity-item">
                                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="activity-name">
                                        {r.name}
                                    </a>
                                    <p className="activity-desc">
                                        {t(r.description, repoDescriptionsCa[r.name] ?? r.description)}
                                    </p>
                                    <p className="activity-meta">
                                        {r.language && <span className="activity-lang">{r.language}</span>}
                                        <span>{t("Last push", "Últim push")} <time dateTime={r.pushedAt}>{formatDate(r.pushedAt, lang)}</time></span>
                                        {cs && (
                                            <Link viewTransition to={lp(`/projects/${cs.slug}`)} className="activity-cs">
                                                {t("Case study", "Cas d'estudi")}
                                            </Link>
                                        )}
                                    </p>
                                </li>
                            );
                        })}
                    </ol>
                </section>
            )}
        </div>
    );
}
