import React, { useState } from "react";
import { Copy, Check } from "lucide-react";
import "./css/privacy.css";
import { useT } from "./i18n.js";

const CONTACT_EMAIL = "mireia.lopez.bruch@gmail.com";

export default function Privacy() {
    const [copied, setCopied] = useState(false);
    const t = useT();

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(CONTACT_EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <section className="privacy-page">
            <h1>{t("Privacy Notice", "Avís de privacitat")}</h1>
            <p className="privacy-updated">{t("Last updated: January 2027", "Última actualització: gener de 2027")}</p>

            <h2>{t("Who is responsible", "Qui n'és responsable")}</h2>
            <p>
                {t(
                    "This is the personal portfolio of Mireia Lopez Bruch. For any question about your personal data, contact me at ",
                    "Aquest és el portfoli personal de Mireia Lopez Bruch. Per a qualsevol pregunta sobre les teves dades personals, escriu-me a "
                )}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                <button type="button" className="copy-email-btn" onClick={copyEmail} aria-label={t("Copy email address", "Copiar l'adreça de correu")}>
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? t("Copied", "Copiada") : t("Copy", "Copiar")}</span>
                </button>
            </p>

            <h2>{t("What this site does not do", "Què no fa aquest web")}</h2>
            <p>
                {t(
                    "This site has no analytics, no advertising, no tracking cookies, no contact forms and no embedded third-party players. I do not collect, sell or share data about you. Everything the site needs, including its fonts, is served from this site itself: nothing is loaded from Google Fonts or other third-party servers.",
                    "Aquest web no té analítica, ni publicitat, ni galetes de seguiment, ni formularis de contacte, ni reproductors incrustats de tercers. No recullo, no venc ni comparteixo dades sobre tu. Tot el que necessita el web, fonts incloses, se serveix des del mateix web: no es carrega res de Google Fonts ni d'altres servidors de tercers."
                )}
            </p>

            <h2>{t("Hosting", "Allotjament")}</h2>
            <p>
                {t(
                    "The site is hosted on GitHub Pages, operated by GitHub, Inc. (USA). When you visit, your browser sends technical data such as your IP address, browser type and the requested page to GitHub's servers. GitHub may log this data to deliver the site securely and protect against abuse. The legal basis is my legitimate interest in running a secure, working website (Art. 6(1)(f) GDPR). GitHub is certified under the EU–U.S. Data Privacy Framework. See the ",
                    "El web està allotjat a GitHub Pages, que gestiona GitHub, Inc. (Estats Units). Quan el visites, el teu navegador envia dades tècniques com la teva adreça IP, el tipus de navegador i la pàgina que demanes als servidors de GitHub. GitHub pot registrar aquestes dades per servir el web de manera segura i protegir-lo d'abusos. La base legal és el meu interès legítim a tenir un web segur i que funcioni (art. 6.1.f del RGPD). GitHub està certificat dins del Marc de Privacitat de Dades UE-EUA. Consulta la "
                )}
                <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">
                    {t("GitHub Privacy Statement", "declaració de privacitat de GitHub")}
                </a>.
            </p>

            <h2>{t("Stored on your device", "Què es guarda al teu dispositiu")}</h2>
            <p>
                {t(
                    <>If you switch between light and dark mode, or between English and Catalan, your choice is saved in your browser's local storage under the keys <code>theme</code> and <code>lang</code>. It never leaves your device and you can clear it at any time in your browser settings.</>,
                    <>Si canvies entre el mode clar i el fosc, o entre l'anglès i el català, la teva tria es guarda a l'emmagatzematge local del navegador amb les claus <code>theme</code> i <code>lang</code>. No surt mai del teu dispositiu i la pots esborrar quan vulguis des de la configuració del navegador.</>
                )}
            </p>

            <h2>{t("External links", "Enllaços externs")}</h2>
            <p>
                {t(
                    "Links to other sites (LinkedIn, Instagram, Linktree, my projects, etc.) only load those sites when you click them. Their own privacy policies apply there.",
                    "Els enllaços a altres webs (LinkedIn, Instagram, Linktree, els meus projectes, etc.) només carreguen aquests webs quan hi fas clic. Allà s'hi apliquen les seves pròpies polítiques de privacitat."
                )}
            </p>

            <h2>{t("Your rights", "Els teus drets")}</h2>
            <p>
                {t(
                    "Under the GDPR you have the right to access, correct, delete or restrict the processing of your personal data and to object to it. Because I hold no data about visitors myself, requests about hosting logs are best directed to GitHub, but feel free to contact me. You can also complain to a data protection authority, for example the Dutch ",
                    "D'acord amb el RGPD, tens dret a accedir a les teves dades personals, rectificar-les, suprimir-les o limitar-ne el tractament, i a oposar-t'hi. Com que jo no guardo cap dada dels visitants, les sol·licituds sobre els registres de l'allotjament és millor adreçar-les a GitHub, però em pots escriure igualment. També pots presentar una reclamació davant d'una autoritat de protecció de dades, per exemple la neerlandesa "
                )}
                <a href="https://autoriteitpersoonsgegevens.nl/en" target="_blank" rel="noopener noreferrer">
                    Autoriteit Persoonsgegevens
                </a>{" "}
                {t("or the one in your own country.", "o la del teu país.")}
            </p>
        </section>
    );
}
