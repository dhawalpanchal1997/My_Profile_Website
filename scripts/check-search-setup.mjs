// Checks search and link-preview tags. Usage: node scripts/check-search-setup.mjs [base URL]
import assert from "node:assert/strict";

const base = process.argv[2] ?? "http://localhost:3419";
const SITE = "https://dhawalpanchal.vercel.app";
const get = async (path) => {
  const res = await fetch(base + path);
  assert.equal(res.status, 200, `${path} returned ${res.status}`);
  return res;
};

for (const [path, url] of [["/", SITE], ["/projects", `${SITE}/projects`]]) {
  const html = await (await get(path)).text();
  assert.ok(html.includes(`<link rel="canonical" href="${url}"/>`), `${path}: canonical`);
  assert.ok(html.includes(`<meta property="og:url" content="${url}"/>`), `${path}: og:url`);
  assert.ok(html.includes(`<meta property="og:image" content="${SITE}/opengraph-image`), `${path}: og:image`);
  assert.ok(html.includes('<meta name="twitter:card" content="summary_large_image"/>'), `${path}: twitter:card`);
  assert.ok(!/<meta name="robots" content="[^"]*noindex/.test(html), `${path}: noindex`);
  if (path === "/") {
    assert.ok(html.includes('<meta name="google-site-verification" content="O2fh6rkrsFEgrkv01_lMfLNxQROJgLQTwTjDKiMxK20"/>'), "Google verification");
    const person = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
    assert.equal(person["@type"], "Person");
    assert.equal(person.url, SITE);
  }
}

assert.ok((await (await get("/robots.txt")).text()).includes(`Sitemap: ${SITE}/sitemap.xml`));
const sitemap = await (await get("/sitemap.xml")).text();
for (const url of [SITE, `${SITE}/projects`]) assert.ok(sitemap.includes(`<loc>${url}</loc>`), `sitemap: ${url}`);
assert.equal((await get("/opengraph-image")).headers.get("content-type"), "image/png");

const missing = await fetch(`${base}/no-such-page`);
assert.equal(missing.status, 404);
assert.ok(!(await missing.text()).includes('rel="canonical"'), "404 must not claim a canonical URL");

console.log("Search setup OK");
