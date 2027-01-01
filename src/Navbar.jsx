import React from "react";
import { Link, NavLink } from "react-router-dom";
import { House, GraduationCap, Briefcase, Award, FolderGit2, Globe } from "lucide-react";
import { useMediaQuery } from "react-responsive";
import ThemeToggle from "./ThemeToggle.jsx";
import LanguageToggle from "./LanguageToggle.jsx";
import { useT, useLocalePath } from "./i18n.js";
import "./css/navbar.css";

import mireia from "./assets/images/nav icons/mireia.png";

// `short` is the label in the phone tab bar, where there is room for about ten letters
const navItems = [
    { path: "/", name: ["Home", "Inici"], short: ["Home", "Inici"], Icon: House },
    { path: "/education", name: ["Education", "Estudis"], short: ["Studies", "Estudis"], Icon: GraduationCap },
    { path: "/experience", name: ["Experience", "Experiència"], short: ["Work", "Feina"], Icon: Briefcase },
    { path: "/achievements", name: ["Achievements", "Assoliments"], short: ["Awards", "Premis"], Icon: Award },
    { path: "/projects", name: ["Projects", "Projectes"], short: ["Projects", "Projectes"], Icon: FolderGit2 },
    { path: "/interests", name: ["Interests", "Interessos"], short: ["Interests", "Interessos"], Icon: Globe },
];

const linkClass = ({ isActive }) => `nav-item ${isActive ? "active" : ""}`;

export default function Navbar({ theme, toggleTheme }) {
    const isDesktop = useMediaQuery({ query: "(min-width: 961px)" });
    const textLinks = useMediaQuery({ query: "(min-width: 771px)" });
    const t = useT();
    const lp = useLocalePath();

    // Phones: name, photo and theme switch on top; the pages in a tab bar at the bottom
    if (!textLinks) {
        return (
            <>
                <header id="nav-container" className="phone-top">
                    <div id="nav">
                        <Link viewTransition to={lp("/")} className="phone-identity">
                            <img src={mireia} width="36" height="36" alt="" />
                            <span>Mireia Lopez Bruch</span>
                        </Link>
                        <div className="nav-controls">
                            <LanguageToggle />
                            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
                        </div>
                    </div>
                </header>

                <nav className="tab-bar" aria-label={t("Main", "Principal")}>
                    {navItems.map(({ path, name, short, Icon }) => (
                        <NavLink viewTransition key={path} to={lp(path)} end={path === "/"} className={linkClass} aria-label={t(...name)}>
                            <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                            <span aria-hidden="true">{t(...short)}</span>
                        </NavLink>
                    ))}
                </nav>
            </>
        );
    }

    // Tablets and laptops: the pages as text links in the top bar
    return (
        <div id="nav-container">
            <div id="nav">
                <div>
                    {isDesktop && (
                        <div id="mireia-container">
                            <img src={mireia} height={50} alt="Mireia Lopez Bruch" />
                            <div>
                                <h3>Mireia Lopez Bruch</h3>
                                <p>{t("MSc CS at TU Delft", "Màster en Informàtica a la TU Delft")}</p>
                            </div>
                        </div>
                    )}
                </div>

                <nav id="links" aria-label={t("Main", "Principal")}>
                    {navItems.map(({ path, name }) => (
                        <NavLink viewTransition key={path} to={lp(path)} end={path === "/"} className={linkClass}>
                            <span>{t(...name)}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="nav-controls">
                    <LanguageToggle />
                    <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
                </div>
            </div>
        </div>
    );
}
