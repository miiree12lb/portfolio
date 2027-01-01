import React from "react";
import "./css/interests.css";
import TravelGlobe from "./TravelGlobe";
import QuotesCarousel from "./QuotesCarousel";
import ResourcesSection from "./ResourcesSection";
import { useT } from "./i18n.js";

export default function Interests ({theme}) {
    const t = useT();
    return (<>
        <div className="interests-page">
            <header className="interests-header">
                <h1>{t("Beyond Tech", "Més enllà de la tecnologia")}</h1>
                <p className="sub-header">{t("A glimpse into my travels, resources I like, and favorite quotes.", "Una ullada als meus viatges, recursos que m'agraden i cites preferides.")}</p>
            </header>

            <section className="travel-section">
                <h2>{t("Visited Countries", "Països visitats")}</h2>
                <TravelGlobe theme={theme}/>
            </section>

            <section className="resources-section">
                <h2>{t("Resources", "Recursos")}</h2>
                <ResourcesSection />
            </section>

            <section className="quotes-section">
                <h2>{t("Quotes", "Cites")}</h2>
                <QuotesCarousel />
            </section>
        </div>
            
    </>)
}