// Runs before every build (npm run build). Saves my most recently updated public GitHub
// repositories to src/activity.json, which the Home page shows under "Lately on GitHub".
// Fetching at build time keeps the promise in the privacy notice: visitors' browsers never
// contact GitHub's API. If GitHub can't be reached, the last saved list is kept.
const fs = require("fs");
const path = require("path");

const USER = "miiree12lb";
const OUT = path.join(__dirname, "..", "src", "activity.json");
const SKIP = new Set([USER]); // the profile README repository
const COUNT = 4;

async function main() {
    const headers = { Accept: "application/vnd.github+json", "User-Agent": `${USER}-portfolio-build` };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

    const res = await fetch(`https://api.github.com/users/${USER}/repos?type=owner&sort=pushed&per_page=20`, {
        headers,
        signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`GitHub answered ${res.status}`);

    const repos = (await res.json())
        .filter((r) => !r.fork && !r.private && !r.archived && !SKIP.has(r.name) && r.description)
        .slice(0, COUNT)
        .map((r) => ({
            name: r.name,
            description: r.description,
            language: r.language,
            pushedAt: r.pushed_at,
            url: r.html_url,
        }));

    fs.writeFileSync(OUT, JSON.stringify({ fetchedAt: new Date().toISOString(), repos }, null, 2) + "\n");
    console.log(`fetch-activity: saved ${repos.length} repositories`);
}

main().catch((err) => {
    console.warn(`fetch-activity: kept the saved list (${err.message})`);
});
