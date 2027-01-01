import React, { useState, useEffect, useRef } from "react";
import Globe from "react-globe.gl";
import * as THREE from "three";
import { useMediaQuery } from "react-responsive";
import "./css/travelGlobe.css";
import { useT, useLang, LOCALES } from "./i18n.js";

export default function TravelGlobe({ theme = "dark" }) {
    const globeRef = useRef();
    const wrapperRef = useRef();
    const [size, setSize] = useState({ width: 0, height: 0 });
    const [countriesGeo, setCountriesGeo] = useState({ features: [] });
    const [selectedCountry, setSelectedCountry] = useState(null);
    const t = useT();
    const lang = useLang();
    const isDesktop = useMediaQuery({ query: "(min-width: 531px)" });

    // Visited countries, by ISO code, with the name shown in the text list
    const visited = {
        USA: "United States", ESP: "Spain", FRA: "France", ITA: "Italy", VAT: "Vatican City",
        DEU: "Germany", GBR: "United Kingdom", BEL: "Belgium", IRL: "Ireland", NLD: "Netherlands",
        CHE: "Switzerland", NOR: "Norway", SWE: "Sweden", TUR: "Türkiye", GRC: "Greece",
        HRV: "Croatia", SVN: "Slovenia", LUX: "Luxembourg", MCO: "Monaco", AND: "Andorra",
        PRT: "Portugal", HUN: "Hungary", CZE: "Czechia", SVK: "Slovakia", AUT: "Austria",
        DNK: "Denmark", CAN: "Canada",
    };
    const visitedCa = {
        USA: "Estats Units", ESP: "Espanya", FRA: "França", ITA: "Itàlia", VAT: "Ciutat del Vaticà",
        DEU: "Alemanya", GBR: "Regne Unit", BEL: "Bèlgica", IRL: "Irlanda", NLD: "Països Baixos",
        CHE: "Suïssa", NOR: "Noruega", SWE: "Suècia", TUR: "Turquia", GRC: "Grècia",
        HRV: "Croàcia", SVN: "Eslovènia", LUX: "Luxemburg", MCO: "Mònaco", AND: "Andorra",
        PRT: "Portugal", HUN: "Hongria", CZE: "Txèquia", SVK: "Eslovàquia", AUT: "Àustria",
        DNK: "Dinamarca", CAN: "Canadà",
    };
    const names = lang === "ca" ? visitedCa : visited;
    const visitedISO = Object.keys(visited);
    const visitedNames = Object.values(names).sort((a, b) => a.localeCompare(b, LOCALES[lang]));

    // Country names on the globe in the page's language (the map data only has English names)
    const regionNames = (() => {
        try { return new Intl.DisplayNames([LOCALES[lang]], { type: "region" }); } catch (e) { return null; }
    })();
    const countryName = (d) => {
        const iso = getCountryISO(d);
        if (names[iso]) return names[iso];
        if (lang === "ca" && regionNames && d.ISO_A2 && d.ISO_A2 !== "-99") {
            try { return regionNames.of(d.ISO_A2); } catch (e) { /* unknown code */ }
        }
        return d.NAME || d.ADMIN;
    };

    const getCountryISO = (properties) => {
        if (properties.ISO_A3 && properties.ISO_A3 !== "-99") return properties.ISO_A3;
        if (properties.ADM0_A3) return properties.ADM0_A3;
        if (properties.WB_A2) return properties.WB_A2;
        return properties.ISO_A3;
    };

    // The globe draws a canvas of the given size; follow the column it sits in
    useEffect(() => {
        const el = wrapperRef.current;
        if (!el || typeof ResizeObserver === "undefined") return undefined;
        const observer = new ResizeObserver(([entry]) => {
            const { width, height } = entry.contentRect;
            setSize({ width: Math.round(width), height: Math.round(height) });
        });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        // Served from /public so visitors don't make a request to a third party
        fetch(`${import.meta.env.BASE_URL}countries.geojson`)
            .then((res) => res.json())
            .then((data) => setCountriesGeo(data));
    }, []);

    useEffect(() => {
        const altitude = isDesktop ? 2.2 : 4.4; 
        if (globeRef.current) {
            globeRef.current.pointOfView({ lat: 40, lng: 10, altitude: altitude }, 1000);
            globeRef.current.controls().autoRotate = true;
            globeRef.current.controls().autoRotateSpeed = 0.5;
        }
    }, [theme]);

    // Definim el material personalitzat per a la superfície de la terra (el mar)
    const customGlobeMaterial = new THREE.MeshPhongMaterial({
        color: theme === "dark" ? "#173c70" : "#cae8ff", // Blau marí fosc en dark, blau cel clar en light
        shininess: 0.7
    });

    return (
        <>
            <div
                className={`globe-wrapper ${theme}`}
                role="img"
                aria-label={t(`Interactive 3D globe with the ${visitedNames.length} countries I've visited highlighted in gold. The full list follows.`, `Globus 3D interactiu amb els ${visitedNames.length} països que he visitat marcats en daurat. A continuació hi ha la llista completa.`)}
                ref={wrapperRef}
                style={{ position: "relative", width: "100%", height: isDesktop ? "420px" : "340px" }}>
                <Globe
                    key={theme}
                    ref={globeRef}
                    width={size.width || undefined}
                    height={size.height || undefined}
                    globeMaterial={customGlobeMaterial} // Assignem el material del mar aquí
                    backgroundColor="rgba(0,0,0,0)" // Fons transparent per al contenidor
                    
                    polygonsData={countriesGeo.features}
                    polygonCapColor={(d) => {
                        const iso = getCountryISO(d.properties);
                        const isVisited = visitedISO.includes(iso);
                        if (isVisited) return "rgb(148, 105, 45)";
                        return theme === "dark" 
                            ? "rgb(30, 30, 30)" 
                            : "rgb(255, 255, 255)"; // Països en blanc/gris clar
                    }}
                    polygonSideColor={() => "rgb(20, 20, 20)"}
                    polygonStrokeColor={() => { return theme === "dark" ? "#444444" : "#a0a0a0"}}
                    polygonAltitude={0.007}
                    polygonLabel={({ properties: d }) => {
                        const iso = getCountryISO(d);
                        return `
                            <div style="
                                background: ${theme === "dark" ? "#000000" : "#ffffff"}; 
                                color: ${theme === "dark" ? "#ffffff" : "#000000"}; 
                                padding: 6px 12px; 
                                border-radius: 6px; 
                                border: 1px solid #94692d; 
                                font-family: sans-serif;
                            ">
                                <b>${countryName(d)}</b> ${visitedISO.includes(iso) ? t(" (Visited)", " (visitat)") : ""}
                            </div>
                        `;
                    }}
                />
            </div>

            <details className="globe-list" open={isDesktop}>
                <summary>{t(`${visitedNames.length} countries`, `${visitedNames.length} països`)}</summary>
                <ul>
                    {visitedNames.map((name) => <li key={name}>{name}</li>)}
                </ul>
            </details>
        </>
    );
}