import { useLayoutEffect } from "react";

// The blocks that fade in and out while scrolling. Boxes move as one piece (what's inside
// them doesn't move again); headings, paragraphs and list items move on their own.
const BOXES = [
    ".featured-card", ".info-box", ".project-box", ".resource-item", ".overview-card", ".overview-item",
    ".cs-decision", ".cs-challenge", ".cs-results > li", ".activity-item", ".quotes-card",
    ".lyra-panel", ".cs-stack", ".summary-pills", ".cs-links", ".cs-meta", ".globe-list",
    ".exp-link", ".card-cta", ".tech-filter", ".globe-wrapper", ".date-badge", ".year-badge", "table", "dl", "figure",
    ".hero-actions", ".home-featured-all", ".back-link",
];
const TEXT = ["h1", "h2", "h3", "h4", "p", "li"];
const SKIP = [...BOXES, ".cs-sticky", ".popup-overlay"].map((s) => `${s} *`).join(", ");
const SELECTOR = `:is(${[...BOXES, ...TEXT].join(", ")}):not(${SKIP})`;
// The footer comes in too, in three pieces: the logo, the icons and the copyright line
const FOOTER = "#footer > a, #footer-icons, #footer-text";

const FADE = 200; // pixels over which a block comes in from the bottom
const LEAVE = 110; // pixels over which it goes out, finishing as it reaches the navigation bar
const LEAVE_PHONE = 45; // the same on phones, where the screen is short and the bar is close
const RISE = 56; // how far it travels up while coming in
// Phones: the screen is short, so blocks come in over less distance and move less,
// and the space above the tab bar is never left empty
const FADE_PHONE = 110;
const RISE_PHONE = 18;
const SMALL_IN_PHONE = 0.95;
const SINK = 16; // how far it drifts up while going out at the top
const SMALL_IN = 0.86; // size it starts at when coming in
const SMALL_OUT = 0.86; // size it shrinks to when going out (the same as coming in)

const clamp = (n) => (n < 0 ? 0 : n > 1 ? 1 : n);

/* Blocks follow the scroll: a block comes in gradually as it rises from the bottom of the
   screen (or from under the phone's tab bar), growing from a smaller size and fading in, and fades out gradually as it slides under the
   navigation bar at the top. Scrolling back plays the same thing in reverse. What's on screen
   when a page opens rises in once, one block after another. Works in every browser; does
   nothing for people who ask their system for reduced motion. */
export default function useScrollReveal(pathname) {
    // Runs before the page is painted, so nothing shows and then hides again
    useLayoutEffect(() => {
        const route = document.getElementById("route");
        if (!route) return undefined;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

        let blocks = [];
        let leaveBy = LEAVE;
        let fadeBy = FADE;
        let riseBy = RISE;
        let smallIn = SMALL_IN;
        let top = 0;
        let bottom = window.innerHeight;

        // The visible band: below the navigation bar, above the phone's tab bar
        const measureBars = () => {
            const nav = document.getElementById("nav-container");
            const tabs = document.querySelector(".tab-bar");
            top = nav ? Math.max(0, nav.getBoundingClientRect().bottom) : 0;
            const tabsTop = tabs ? tabs.getBoundingClientRect().top : window.innerHeight;
            bottom = Math.min(window.innerHeight, tabsTop > 0 ? tabsTop : window.innerHeight);
            leaveBy = tabs ? LEAVE_PHONE : LEAVE;
            fadeBy = tabs ? FADE_PHONE : FADE;
            riseBy = tabs ? RISE_PHONE : RISE;
            smallIn = tabs ? SMALL_IN_PHONE : SMALL_IN;
        };

        // Footer blocks come in over the last bit of scroll instead
        const inFooter = new WeakSet();
        // How far along each block already was when the page opened (so it isn't left half faded)
        const headStart = new WeakMap();
        // What each block currently has applied, to work out where it really sits
        const applied = new WeakMap();
        // Side titles that stay in place while their section scrolls (position: sticky)
        const stickyOf = new WeakMap();

        const update = () => {
            // At the very top and bottom of the page nothing stays half faded
            const scrolled = window.scrollY;
            const left = document.documentElement.scrollHeight - window.innerHeight - scrolled;
            // The footer ends the page, so there's almost no scroll left once it shows up: a scroll-linked
            // fade would be over in one turn of the wheel. It plays a short entrance instead, as soon as it
            // comes into view, and goes back when it leaves (see #footer .reveal in motion.css).
            const footerBox = document.getElementById("footer");
            const footerIn = footerBox ? footerBox.getBoundingClientRect().top < bottom - 8 : false;
            for (const el of blocks) {
                if (inFooter.has(el)) {
                    el.classList.toggle("footer-in", footerIn);
                    continue;
                }
                // Its position without our own movement, so the effect doesn't feed on itself
                const r = el.getBoundingClientRect();
                const a = applied.get(el) || { y: 0, s: 1 };
                // Blocks scale from their top edge (see .reveal in motion.css), so only the move counts
                const realTop = r.top - a.y;

                // The same distance for every block, small or big, so short titles don't pop in
                // Blocks that were on screen when the page opened count as already in
                const head = headStart.get(el) || 0;
                let enter = clamp(Math.max((bottom - realTop) / fadeBy + head, 1 - left / fadeBy));
                let leave;
                const sticky = stickyOf.get(el);
                if (sticky) {
                    // A side title only goes when its section pushes it up to the navigation bar
                    const stuckAt = parseFloat(getComputedStyle(sticky).top) || top;
                    // It fades and shrinks while pushed up from where it sticks until half of it is under the bar
                    const room = Math.max(stuckAt - top + sticky.offsetHeight * 0.5, 1);
                    // A sticky block itself moves with our effect, so use its real position
                    const stickyTop = sticky === el ? realTop : sticky.getBoundingClientRect().top;
                    const pushed = Math.max(0, stuckAt - stickyTop);
                    leave = clamp(Math.max(1 - pushed / room, 1 - scrolled / leaveBy));
                } else {
                    leave = clamp(Math.max((realTop - top) / leaveBy, 1 - scrolled / leaveBy));
                }

                const shown = Math.min(enter, leave);
                el.style.opacity = shown === 1 ? "" : String(shown);
                // Ease the movement so it slows down as it arrives
                const e = 1 - (1 - enter) ** 3;
                const y = shown === 1 ? 0 : (1 - e) * riseBy - (1 - leave) * SINK;
                const scale = shown === 1 ? 1 : (smallIn + (1 - smallIn) * e) * (SMALL_OUT + (1 - SMALL_OUT) * leave);
                el.style.transform = shown === 1 ? "" : `translateY(${y.toFixed(1)}px) scale(${scale.toFixed(3)})`;
                applied.set(el, { y, s: scale });
            }
        };

        const stickyParent = (el) => {
            for (let n = el; n && n !== route; n = n.parentElement) {
                if (getComputedStyle(n).position === "sticky") return n;
            }
            return null;
        };

        let frame = 0;
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(() => { frame = 0; update(); });
        };

        let order = 0;
        const collect = () => {
            const footer = document.getElementById("footer");
            const found = [...route.querySelectorAll(SELECTOR), ...(footer ? footer.querySelectorAll(FOOTER) : [])];
            found.forEach((el) => {
                if (el.closest("#footer")) inFooter.add(el);
                if (el.classList.contains("reveal")) return;
                el.classList.add("reveal");
                const sticky = stickyParent(el);
                if (sticky && !sticky.classList.contains("cs-sticky")) stickyOf.set(el, sticky);
                const r = el.getBoundingClientRect();
                if (inFooter.has(el)) return;
                if (r.bottom > top && r.top < bottom && window.scrollY < 1) {
                    headStart.set(el, 1 - clamp((bottom - r.top) / fadeBy));
                }
                // The Home introduction has its own entrance, so it only joins in on scroll
                if (r.bottom > top && r.top < bottom && !el.closest(".hero-section")) {
                    // On screen as the page opens: rise in once, one after another
                    el.style.animationDelay = `${Math.min(order++ * 80, 640)}ms`;
                    el.classList.add("reveal-intro");
                    el.addEventListener("animationend", () => {
                        el.classList.remove("reveal-intro");
                        el.style.animationDelay = "";
                    }, { once: true });
                }
            });
            blocks = [...route.querySelectorAll(".reveal"), ...document.querySelectorAll("#footer .reveal")];
        };

        measureBars();
        collect();
        update();

        // New content (a lazy page, an opened list) joins in
        let queued = false;
        const mo = new MutationObserver(() => {
            if (queued) return;
            queued = true;
            requestAnimationFrame(() => { queued = false; collect(); update(); });
        });
        mo.observe(route, { childList: true, subtree: true });

        const onResize = () => { measureBars(); schedule(); };
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", onResize);

        return () => {
            cancelAnimationFrame(frame);
            mo.disconnect();
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", onResize);
        };
    }, [pathname]);
}
