import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { visibleCaseStudies, localizeStudy } from "./caseStudies.js";
import { useT, useLang, useLocalePath } from "./i18n.js";
import LyraHero from "./LyraHero.jsx";
import portrait from "./assets/images/mireia-portrait.jpg";
import { titleTransition } from "./motion.js";

import "./css/home.css";
import "./css/caseStudy.css";

const GITHUB_URL = "https://github.com/miiree12lb";
const VIDEOS_URL = "https://videos.miiree12lb.site/";

/* The intro plays once, when the site is opened or refreshed. Coming back to Home from
   another page shows it straight away, and so does a system setting for reduced motion. */
let introPlayed = false;



export default function Home() {
    const t = useT();
    const lang = useLang();
    const lp = useLocalePath();
    const featured = visibleCaseStudies.slice(0, 3).map((cs) => localizeStudy(cs, lang));
    const [intro] = useState(() => !introPlayed);
    useEffect(() => { introPlayed = true; }, []);

    return (
        <div className={`home${intro ? " home-intro" : ""}`}>
            <section className="hero-section">
                <div className="hero-container">
                    <div className="hero-intro">
                        <p className="hero-hello">
                            {/* Shown only on screens where the navigation bar leaves out the photo */}
                            <img src={portrait} alt="" className="hero-avatar" width="64" height="64" />
                            {t("Hi, I'm", "Hola, soc")}
                        </p>
                        <h1 className="hero-title">
                            <span>Mireia</span> <span>Lopez Bruch</span>
                        </h1>

                        <p className="hero-tagline">
                            {t(
                                "Developer and video creator: building software and making computer science easier to understand.",
                                "Desenvolupadora i creadora de vídeos: faig programari i faig la informàtica més fàcil d'entendre."
                            )}
                        </p>
                    </div>

                    <div className="hero-details">
                        <p className="hero-description">
                            {t(
                                <>
                                    Originally from Barcelona, I'm studying for an MSc in Computer Science at{" "}
                                    <strong>TU Delft</strong>, after a BSc in Technical Computer Science at the{" "}
                                    <strong>University of Twente</strong>. I build web apps, like the website of Spain's
                                    informatics olympiad for girls and a chore scheduler for shared houses, and
                                    I make short videos that explain topics like cryptography and programming paradigms.
                                </>,
                                <>
                                    Soc de Barcelona i estudio un màster en Informàtica a la{" "}
                                    <strong>TU Delft</strong>, després d'un grau en Informàtica a la{" "}
                                    <strong>Universitat de Twente</strong>. Faig aplicacions web, com el web de l'olimpíada
                                    informàtica femenina d'Espanya i un planificador de tasques per a pisos compartits, i faig vídeos curts que expliquen temes com la criptografia i els paradigmes de programació.
                                </>
                            )}
                        </p>
                    </div>

                    <div className="hero-actions">
                        <Link viewTransition to={lp("/projects")} className="btn-primary">
                            {t("See my projects", "Veure els meus projectes")}
                        </Link>
                        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                            GitHub <ExternalLink size={16} />
                        </a>
                        <a href={VIDEOS_URL} target="_blank" rel="noopener noreferrer" className="btn-tertiary">
                            {t("Watch my videos", "Veure els meus vídeos")} <ExternalLink size={16} />
                        </a>
                    </div>

                    <LyraHero />
                </div>
            </section>

            {featured.length > 0 && (
                <section className="home-featured">
                    <div className="home-featured-header">
                        <h2>{t("Selected work", "Projectes destacats")}</h2>
                        <Link viewTransition to={lp("/projects")} className="home-featured-all">
                            {t("All projects", "Tots els projectes")}
                        </Link>
                    </div>
                    <div className="featured-grid">
                        {featured.map((cs) => (
                            <Link viewTransition to={lp(`/projects/${cs.slug}`)} className="featured-card" key={cs.slug}>
                                {!cs.published && <span className="cs-draft">{t("Draft", "Esborrany")}</span>}
                                <h3 style={titleTransition(cs.slug)}>{cs.title}</h3>
                                <p>{cs.tagline}</p>
                                <ul className="cs-stack" aria-label={t("Tech stack", "Tecnologies")}>
                                    {cs.stack.slice(0, 4).map((tech) => <li key={tech}>{tech}</li>)}
                                </ul>
                                <span className="featured-cta">{t("Read case study", "Llegir el cas d'estudi")}</span>
                            </Link>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
