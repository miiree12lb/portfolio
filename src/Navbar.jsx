import React from "react";
import { Link, NavLink } from "react-router-dom";
import { House, GraduationCap, Briefcase, Award, FolderGit2, Globe } from "lucide-react";
import { useMediaQuery } from "react-responsive";
import ThemeToggle from "./ThemeToggle.jsx";
import "./css/navbar.css";

import mireia from "./assets/images/nav icons/mireia.png";

// `short` is the label in the phone tab bar, where there is room for about ten letters
const navItems = [
    { path: "/", name: "Home", short: "Home", Icon: House },
    { path: "/education", name: "Education", short: "Studies", Icon: GraduationCap },
    { path: "/experience", name: "Experience", short: "Work", Icon: Briefcase },
    { path: "/achievements", name: "Achievements", short: "Awards", Icon: Award },
    { path: "/projects", name: "Projects", short: "Projects", Icon: FolderGit2 },
    { path: "/interests", name: "Interests", short: "Interests", Icon: Globe },
];

const linkClass = ({ isActive }) => `nav-item ${isActive ? "active" : ""}`;

export default function Navbar({ theme, toggleTheme }) {
    const isDesktop = useMediaQuery({ query: "(min-width: 961px)" });
    const textLinks = useMediaQuery({ query: "(min-width: 771px)" });

    // Phones: name, photo and theme switch on top; the pages in a tab bar at the bottom
    if (!textLinks) {
        return (
            <>
                <header id="nav-container" className="phone-top">
                    <div id="nav">
                        <Link viewTransition to="/" className="phone-identity">
                            <img src={mireia} width="36" height="36" alt="" />
                            <span>Mireia Lopez Bruch</span>
                        </Link>
                        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
                    </div>
                </header>

                <nav className="tab-bar" aria-label="Main">
                    {navItems.map(({ path, name, short, Icon }) => (
                        <NavLink viewTransition key={path} to={path} end={path === "/"} className={linkClass} aria-label={name}>
                            <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                            <span aria-hidden="true">{short}</span>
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
                                <p>MSc CS at TU Delft</p>
                            </div>
                        </div>
                    )}
                </div>

                <nav id="links" aria-label="Main">
                    {navItems.map(({ path, name }) => (
                        <NavLink viewTransition key={path} to={path} end={path === "/"} className={linkClass}>
                            <span>{name}</span>
                        </NavLink>
                    ))}
                </nav>

                <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            </div>
        </div>
    );
}
