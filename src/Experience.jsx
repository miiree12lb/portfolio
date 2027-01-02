import React from "react";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import "./css/root.css";
import "./css/experience.css";
import { useT, useLocalePath } from "./i18n.js";

// Main experience, newest first. An entry can hold several roles at the same organisation.
// Texts are [English, Catalan] pairs.
const experience = [
    {
        org: "OIFem",
        orgDetail: ["Spain's informatics olympiad for girls", "Olimpíada Informàtica Femenina d'Espanya"],
        roles: [
            {
                title: ["Web Developer", "Desenvolupadora web"],
                period: ["2025 – Present", "2025 – actualitat"],
                points: [
                    ["Designed and built the olympiad's website in React, replacing a site that was hard to maintain. It has been used from the V edition onwards.",
                     "Vaig dissenyar i fer el web de l'olimpíada amb React, substituint un web difícil de mantenir. Es fa servir des de la V edició."],
                    ["The organising team still builds on my design and code, and reaches out to me for changes.",
                     "L'equip organitzador continua treballant sobre el meu disseny i el meu codi, i em demana els canvis."],
                ],
                link: { to: "/projects/oifem", label: ["Read the case study", "Llegir el cas d'estudi"], internal: true },
            },
        ],
    },
    {
        org: ["Educational videos", "Vídeos divulgatius"],
        orgDetail: ["Personal project on Instagram", "Projecte personal a Instagram"],
        roles: [
            {
                title: ["Creator", "Creadora"],
                period: ["Ongoing", "En curs"],
                points: [
                    ["Short videos that explain computer science: cryptography (from Caesar ciphers to HTTPS and the quantum threat), programming paradigms, and building software with AI.",
                     "Vídeos curts que expliquen informàtica: criptografia (del xifratge de Cèsar a HTTPS i l'amenaça quàntica), paradigmes de programació i com fer programari amb IA."],
                ],
                link: { to: "https://www.instagram.com/miiree12lb.cs/", label: ["Watch profile and videos", "Veure els vídeos i el perfil"] },
            },
        ],
    },
    {
        org: "GoStudent",
        orgDetail: ["Online tutoring", "Classes particulars en línia"],
        roles: [
            {
                title: ["Tutor: Mathematics, Catalan & English", "Professora particular: matemàtiques, català i anglès"],
                period: "2022 – 2023",
                points: [
                    ["Taught high-school students one-to-one, with study plans built around each student's exams.",
                     "Classes individuals a estudiants de secundària i batxillerat, amb plans d'estudi pensats per als exàmens de cada estudiant."],
                ],
            },
        ],
    },
];

// Shorter entries, one line each.
const earlier = [
    {
        title: ["Server, M.A.C.S. Lake Delton", "Cambrera, M.A.C.S. Lake Delton"],
        place: ["Wisconsin, USA", "Wisconsin, Estats Units"],
        period: ["Summer 2024", "Estiu 2024"],
        text: ["Served tables and handled takeaway and online orders at a busy restaurant.", "Servia taules i gestionava les comandes per emportar i en línia en un restaurant amb molta feina."],
    },
    {
        title: ["Computer refurbishing project", "Projecte de reutilització d'ordinadors"],
        place: ["Barcelona", "Barcelona"],
        period: ["2021", "2021"],
        text: ["Refurbished unused school computers with Ubuntu and donated them to a primary school in El Raval.", "Vaig posar a punt amb Ubuntu ordinadors de l'escola que no es feien servir i els vam donar a una escola de primària del Raval."],
    },
    {
        title: ["Phone collection for homeless shelters", "Recollida de mòbils per a albergs de persones sense llar"],
        place: ["Barcelona", "Barcelona"],
        period: ["2020", "2020"],
        text: ["Collected and tested around 20 phones so people in shelters could apply for jobs and housing.", "Vaig recollir i provar uns 20 mòbils perquè les persones dels albergs poguessin buscar feina i habitatge."],
    },
];

// [English, Catalan] → the text in the page's language; plain strings stay as they are
const pick = (t, value) => (Array.isArray(value) ? t(...value) : value);

function RoleLink({ link }) {
    const t = useT();
    const lp = useLocalePath();
    if (!link) return null;
    if (link.internal) {
        return (
            <Link viewTransition to={lp(link.to)} className="exp-link">
                {pick(t, link.label)}
            </Link>
        );
    }
    return (
        <a href={link.to} target="_blank" rel="noopener noreferrer" className="exp-link">
            {pick(t, link.label)} <ExternalLink size={15} />
        </a>
    );
}

export default function Experience() {
    const t = useT();
    return (
        <div className="experience-page">
            <header className="experience-header">
                <h1>{t("Experience", "Experiència")}</h1>
                <p className="sub-header">{t("Building software, teaching, and volunteering.", "Fent programari, ensenyant i fent voluntariat.")}</p>
            </header>

            <section className="exp-list" aria-label={t("Experience", "Experiència")}>
                {experience.map((entry) => (
                    <article className="exp-entry" key={pick(t, entry.org)}>
                        <header className="exp-org">
                            <h2>{pick(t, entry.org)}</h2>
                            {entry.orgDetail && <p>{pick(t, entry.orgDetail)}</p>}
                        </header>

                        <div className="exp-roles">
                            {entry.roles.map((role) => (
                                <div className="exp-role" key={pick(t, role.title)}>
                                    <div className="exp-role-head">
                                        <h3>{pick(t, role.title)}</h3>
                                        <span className="exp-period">{pick(t, role.period)}</span>
                                    </div>
                                    <ul>
                                        {role.points.map((point) => <li key={pick(t, point)}>{pick(t, point)}</li>)}
                                    </ul>
                                    <RoleLink link={role.link} />
                                </div>
                            ))}
                        </div>
                    </article>
                ))}
            </section>

            <section className="exp-earlier">
                <h2>{t("Earlier experience", "Experiència anterior")}</h2>
                <ul>
                    {earlier.map((item) => (
                        <li key={pick(t, item.title)}>
                            <div className="exp-earlier-head">
                                <strong>{pick(t, item.title)}</strong>
                                <span className="exp-period">{pick(t, item.period)}</span>
                            </div>
                            <p><span className="exp-place">{pick(t, item.place)}.</span> {pick(t, item.text)}</p>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}
