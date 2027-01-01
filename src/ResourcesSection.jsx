import React from "react";
import { ExternalLink } from "lucide-react";
import "./css/resources.css";
import { useT } from "./i18n.js";

export default function ResourcesSection() {
    const t = useT();
    const youtubeChannels = [
        { name: "QuantumFracture", desc: t("Physics & Science animation", "Animacions de física i ciència"), url: "https://www.youtube.com/@QuantumFracture" },
        { name: "Date un Vlog", desc: t("Astrophysics & Physics", "Astrofísica i física"), url: "https://www.youtube.com/@dateunvlog" },
        { name: "CS50", desc: t("Harvard Computer Science", "Informàtica de Harvard"), url: "https://www.youtube.com/@cs50" },
        { name: "Derivando", desc: t("Mathematics explained easily", "Matemàtiques explicades de manera senzilla"), url: "https://www.youtube.com/@Derivando" },
        { name: "Veritasium", desc: t("Science & Engineering", "Ciència i enginyeria"), url: "https://www.youtube.com/@veritasium" }
    ];

    const codingResources = [
        { name: "Jutge.org", desc: t("Competitive programming problems", "Problemes de programació competitiva"), url: "https://jutge.org/" },
        { name: "HackerRank", desc: t("Coding practice & interview prep", "Pràctica de programació i preparació d'entrevistes"), url: "https://www.hackerrank.com/" },
        { name: "CS50 on edX", desc: t("HarvardX Computer Science Course", "Curs d'informàtica de HarvardX"), url: "https://www.edx.org/school/harvardx" },
        { name: "W3Schools", desc: t("Web development documentation", "Documentació de desenvolupament web"), url: "https://www.w3schools.com/" },
        { name: "GeeksForGeeks", desc: t("Data structures & algorithms", "Estructures de dades i algorismes"), url: "https://www.geeksforgeeks.org/" },
        { name: "StackOverflow", desc: t("Developer community Q&A", "Preguntes i respostes de la comunitat de desenvolupadors"), url: "https://stackoverflow.com/" }
    ];

    return (
        <section className="section" id="channels">

            <div id="interesting" className="resources-grid">
                
                {/* Bloc 1: YouTube Channels */}
                <div id="youtube" className="content-card">
                    <div className="card-header">
                        <h3>{t("YouTube Channels", "Canals de YouTube")}</h3>
                    </div>
                    <div className="resource-list">
                        {youtubeChannels.map((item, index) => (
                            <a
                                key={index}
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="resource-item"
                            >
                                <div className="resource-info">
                                    <span className="resource-name">{item.name}</span>
                                    <span className="resource-desc">{item.desc}</span>
                                </div>
                                <ExternalLink size={16} className="link-icon" />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Bloc 2: Web / Coding Courses */}
                <div id="code" className="content-card">
                    <div className="card-header">
                        <h3>{t("Learn How to Code", "Aprendre a programar")}</h3>
                    </div>
                    <div className="resource-list">
                        {codingResources.map((item, index) => (
                            <a
                                key={index}
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="resource-item"
                            >
                                <div className="resource-info">
                                    <span className="resource-name">{item.name}</span>
                                    <span className="resource-desc">{item.desc}</span>
                                </div>
                                <ExternalLink size={16} className="link-icon" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}