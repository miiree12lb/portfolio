import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { visibleCaseStudies } from "./caseStudies.js";
import { titleTransition } from "./motion.js";
import { ExternalLink } from "lucide-react";
import activity from "./activity.json";
import "./css/caseStudy.css";
import "./css/projects.css";

// "Nov – Dec 2026" → "2026", "2025 – Present" → "2025 – now"
function years(period = "") {
    const found = period.match(/\b(19|20)\d{2}\b/g) || [];
    if (!found.length) return "";
    const first = found[0];
    const last = found[found.length - 1];
    if (/present/i.test(period)) return `${first} – now`;
    return first === last ? first : `${first} – ${last}`;
}

// Every technology used, most used first
function allTechnologies(studies) {
    const count = new Map();
    studies.forEach((cs) => cs.stack.forEach((t) => count.set(t, (count.get(t) || 0) + 1)));
    return [...count.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t]) => t);
}

const GITHUB_URL = "https://github.com/miiree12lb";

const formatDate = (iso) =>
    new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function Projects() {
    const studies = visibleCaseStudies;
    const technologies = useMemo(() => allTechnologies(studies), [studies]);
    const [tech, setTech] = useState(null);

    const matches = (cs) => !tech || cs.stack.includes(tech);
    const matching = studies.filter(matches);
    const repos = activity.repos ?? [];
    // Repositories that have a case study link to it as well
    const caseStudyFor = (repo) => studies.find((cs) => cs.slug === repo.toLowerCase());

    const chooseTech = (t) => setTech(tech === t ? null : t);

    return (
        <div className="projects-page">
            <header className="projects-header">
                <h1>Personal Projects</h1>
                <p className="sub-header">Case studies of projects I've built: the problem, the architecture and the trade-offs.</p>
            </header>

            {studies.length > 0 && (
                <section className="project-index" aria-labelledby="case-studies-title">
                    <h2 id="case-studies-title">Case Studies</h2>

                    <div className="tech-filter" role="group" aria-label="Show projects that use a technology">
                        {technologies.map((t) => (
                            <button
                                type="button"
                                key={t}
                                className="tech-chip"
                                aria-pressed={tech === t}
                                onClick={() => chooseTech(t)}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                    <p className="tech-filter-status" aria-live="polite">
                        {tech ? (
                            <>
                                {matching.length} of {studies.length} use {tech}.{" "}
                                <button type="button" className="tech-clear" onClick={() => setTech(null)}>
                                    Show all
                                </button>
                            </>
                        ) : (
                            "Choose a technology to see where I used it."
                        )}
                    </p>

                    <div className="featured-grid">
                        {studies.map((cs) => {
                            const on = matches(cs);
                            return (
                                <Link
                                    viewTransition
                                    to={`/projects/${cs.slug}`}
                                    className={`featured-card${on ? "" : " is-dimmed"}`}
                                    key={cs.slug}
                                >
                                    {!cs.published && <span className="cs-draft">Draft</span>}
                                    <span className="card-head">
                                        <h3 style={titleTransition(cs.slug)}>{cs.title}</h3>
                                        <span className="project-years">{years(cs.period)}</span>
                                    </span>
                                    <p>{cs.tagline}</p>
                                    <ul className="cs-stack" aria-label="Tech stack">
                                        {cs.stack.map((t) => (
                                            <li key={t} className={t === tech ? "is-match" : undefined}>{t}</li>
                                        ))}
                                    </ul>
                                    <span className="featured-cta">Read case study</span>
                                </Link>
                            );
                        })}
                    </div>
                </section>
            )}

            {repos.length > 0 && (
                <section className="home-activity" aria-labelledby="activity-title">
                    <div className="home-featured-header">
                        <h2 id="activity-title">Lately on GitHub</h2>
                        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="home-featured-all">
                            All repositories <ExternalLink size={14} />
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
                                    <p className="activity-desc">{r.description}</p>
                                    <p className="activity-meta">
                                        {r.language && <span className="activity-lang">{r.language}</span>}
                                        <span>Last push <time dateTime={r.pushedAt}>{formatDate(r.pushedAt)}</time></span>
                                        {cs && (
                                            <Link viewTransition to={`/projects/${cs.slug}`} className="activity-cs">
                                                Case study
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
