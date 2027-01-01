import React, { useState, useEffect, useLayoutEffect, lazy, Suspense, createContext, useContext } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider, Outlet, useLocation, useNavigate } from "react-router-dom";
import useScrollReveal from "./scrollReveal.js";
import { langFromPath, stripLang, withLang, savedLang, browserLang } from "./i18n.js";

import Home from "./Home.jsx";
import Experience from "./Experience.jsx";
import Education from "./Education.jsx";
import Achievements from "./Achievements.jsx";
import Navbar from "./Navbar.jsx";
import Projects from "./Projects.jsx";
import Footer from "./Footer.jsx";
import Privacy from "./Privacy.jsx";
import CaseStudy from "./CaseStudy.jsx";
import PageTitle from "./PageTitle.jsx";

// The Interests page includes a 3D globe library, so it's only downloaded when someone opens it.
const Interests = lazy(() => import("./Interests.jsx"));

import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/400-italic.css"; // code comments
import "./css/theme.css";
import "./css/root.css";
import "./css/components.css";
import "./css/motion.css";

// Theme lives above the router, so the router is created only once.
const ThemeContext = createContext({ theme: "dark", toggleTheme: () => {} });

function Layout() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const lang = langFromPath(pathname);

  // The page's language, for screen readers, spelling and translation tools
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  // First visit without a saved choice: switch to Catalan if the browser prefers it
  useEffect(() => {
    if (savedLang() || lang === "ca") return;
    if (browserLang() === "ca") navigate(withLang(stripLang(pathname), "ca"), { replace: true });
    // Only when the site is first opened
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Every page opens at the top: after a link, the back button or a reload
  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, [pathname]);

  useScrollReveal(pathname);

  // Browsers without page transitions still get a short fade when the page changes
  useEffect(() => {
    if (document.startViewTransition) return;
    const route = document.getElementById("route");
    if (!route) return;
    route.classList.remove("page-enter");
    void route.offsetWidth; // restart the animation
    route.classList.add("page-enter");
  }, [pathname]);
  return (
    <>
      <PageTitle />
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <div id="view">
        <div id="route">
          <Outlet />
        </div>

        <div id="footer">
          <Footer theme={theme} toggleTheme={toggleTheme} />
        </div>
      </div>
    </>
  );
}

function InterestsPage() {
  const { theme } = useContext(ThemeContext);
  return (
    <Suspense fallback={null}>
      <Interests theme={theme} />
    </Suspense>
  );
}

// Every page exists twice: in English at /… and in Catalan at /ca/…
const pages = [
  { path: "", element: <Home /> },
  { path: "experience", element: <Experience /> },
  { path: "education", element: <Education /> },
  { path: "achievements", element: <Achievements /> },
  { path: "projects", element: <Projects /> },
  { path: "projects/:slug", element: <CaseStudy /> },
  { path: "interests", element: <InterestsPage /> },
  { path: "privacy", element: <Privacy /> },
];

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      ...pages.map(({ path, element }) => ({ path: `/${path}`, element })),
      ...pages.map(({ path, element }) => ({ path: path ? `/ca/${path}` : "/ca", element })),
    ],
  },
]);

function Root() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("theme") || "dark"; } catch (e) { return "dark"; }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark-mode", theme === "dark");
    root.classList.toggle("light-mode", theme === "light");
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem("theme", theme); } catch (e) { /* storage unavailable */ }
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <RouterProvider router={router} />
    </ThemeContext.Provider>
  );
}

const rootElement = document.getElementById("root");
if (rootElement) {
  createRoot(rootElement).render(<Root />);
}