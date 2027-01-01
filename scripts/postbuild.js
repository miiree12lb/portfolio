// Runs after `npm run build`.
//
// The site is a single-page app, but link-preview crawlers (LinkedIn, WhatsApp, Slack…) don't run
// JavaScript and GitHub Pages only knows about real files. So this writes one HTML file per page,
// each with its own title, description and preview tags, plus a sitemap.

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const SITE = "https://miiree12lb.site";
const BUILD = path.join(__dirname, "..", "build");
const pages = require("../src/seo.json");

// caseStudies.js is an ES module for the app; load it here without a bundler.
function loadCaseStudies() {
    let src = fs.readFileSync(path.join(__dirname, "..", "src", "caseStudies.js"), "utf8");
    src = src.replace(/^export default .*$/m, "").replace(/^export\s+(const|let|function)/gm, "$1");
    const context = { process: { env: { NODE_ENV: "production" } } };
    vm.createContext(context);
    vm.runInContext(`${src}\n;this.__caseStudies = caseStudies;`, context);
    return context.__caseStudies.filter((cs) => cs.published);
}

const escape = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function setMeta(html, attr, key, value) {
    const tag = `<meta ${attr}="${key}" content="${escape(value)}">`;
    const re = new RegExp(`<meta[^>]*${attr}="${key}"[^>]*>`);
    return re.test(html) ? html.replace(re, tag) : html.replace("</head>", `${tag}</head>`);
}

// Every page has its own preview image in public/og/ (the English home page keeps public/og-image.jpg).
// Catalan pages use public/og/ca/… (the Catalan home page is og/ca/home.jpg), or the English image if there's none.
function previewImage(route, lang) {
    const exists = (rel) => fs.existsSync(path.join(__dirname, "..", "public", rel));
    if (lang === "ca") {
        const rel = route === "/" ? "og/ca/home.jpg" : `og/ca${route}.jpg`;
        if (exists(rel)) return `${SITE}/${rel}`;
    }
    if (route === "/") return `${SITE}/og-image.jpg`;
    return exists(`og${route}.jpg`) ? `${SITE}/og${route}.jpg` : `${SITE}/og-image.jpg`;
}

// "/projects" in Catalan → "/ca/projects"; "/" in Catalan → "/ca"
const localPath = (route, lang) => (lang === "ca" ? (route === "/" ? "/ca" : `/ca${route}`) : route);
const urlOf = (route, lang) => SITE + (localPath(route, lang) === "/" ? "/" : localPath(route, lang));

function render(template, route, lang, { title, description }) {
    const url = urlOf(route, lang);
    let html = template.replace(/<html[^>]*>/, `<html lang="${lang}">`);
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`);
    html = html.replace(/<link[^>]*rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}">`);
    // Tell search engines about the other language of the same page
    html = html.replace(/<link[^>]*rel="alternate"[^>]*hreflang[^>]*>/g, "");
    const alternates =
        `<link rel="alternate" hreflang="en" href="${urlOf(route, "en")}">` +
        `<link rel="alternate" hreflang="ca" href="${urlOf(route, "ca")}">` +
        `<link rel="alternate" hreflang="x-default" href="${urlOf(route, "en")}">`;
    html = html.replace("</head>", `${alternates}</head>`);
    html = setMeta(html, "name", "description", description);
    html = setMeta(html, "property", "og:title", title);
    html = setMeta(html, "property", "og:description", description);
    html = setMeta(html, "property", "og:url", url);
    html = setMeta(html, "property", "og:locale", lang === "ca" ? "ca_ES" : "en_GB");
    html = setMeta(html, "property", "og:image", previewImage(route, lang));
    html = setMeta(html, "property", "og:image:alt", title.replace(" | ", ", "));
    return html;
}

// Titles and descriptions for every page, in both languages
const caseStudies = loadCaseStudies();
const routesFor = (lang) => {
    const routes = { ...pages[lang] };
    for (const found of caseStudies) {
        const cs = lang === "ca" && found.ca ? { ...found, ...found.ca } : found;
        routes[`/projects/${cs.slug}`] = { title: `${cs.title} | Mireia Lopez Bruch`, description: cs.tagline };
    }
    return routes;
};

const template = fs.readFileSync(path.join(BUILD, "index.html"), "utf8");
const written = [];

for (const lang of ["en", "ca"]) {
    for (const [route, meta] of Object.entries(routesFor(lang))) {
        const html = render(template, route, lang, meta);
        const local = localPath(route, lang);
        written.push(local);
        if (local === "/") {
            fs.writeFileSync(path.join(BUILD, "index.html"), html);
            continue;
        }
        // Both /projects.html and /projects/index.html, so the URL works with or without a trailing slash.
        const file = path.join(BUILD, local.slice(1));
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(`${file}.html`, html);
        fs.mkdirSync(file, { recursive: true });
        fs.writeFileSync(path.join(file, "index.html"), html);
    }
}

const today = new Date().toISOString().slice(0, 10);
const sitemap =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    Object.keys(pages.en)
        .concat(caseStudies.map((cs) => `/projects/${cs.slug}`))
        .filter((route) => route !== "/privacy")
        .flatMap((route) =>
            ["en", "ca"].map(
                (lang) =>
                    `  <url><loc>${urlOf(route, lang)}</loc><lastmod>${today}</lastmod>` +
                    `<xhtml:link rel="alternate" hreflang="en" href="${urlOf(route, "en")}"/>` +
                    `<xhtml:link rel="alternate" hreflang="ca" href="${urlOf(route, "ca")}"/></url>`
            )
        )
        .join("\n") +
    `\n</urlset>\n`;
fs.writeFileSync(path.join(BUILD, "sitemap.xml"), sitemap);

console.log(`postbuild: wrote ${written.length} pages (English and Catalan) and sitemap.xml`);
