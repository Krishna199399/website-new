/**
 * Submits all URLs from the live sitemap.xml to Bing / IndexNow after deployment.
 * Usage:
 *   node scripts/submit-indexnow.mjs
 *   node scripts/submit-indexnow.mjs --sitemap=http://127.0.0.1:3198/sitemap.xml --dry-run
 */

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const sitemapArg = args.find((a) => a.startsWith("--sitemap="));
const sitemapUrl = sitemapArg
  ? sitemapArg.slice("--sitemap=".length)
  : "https://krishnafreelance.tech/sitemap.xml";
const key = process.env.INDEXNOW_KEY?.trim() || "kf89a4c2e17b4d3f90a2b8c6e4d1f3a9";

async function run() {
  const parsedSitemap = new URL(sitemapUrl);
  const keyLocation = `${parsedSitemap.origin}/${key}.txt`;

  const keyRes = await fetch(keyLocation);
  const keyBody = (await keyRes.text()).trim();
  if (!keyRes.ok || keyBody !== key) {
    throw new Error(
      `IndexNow key file check failed at ${keyLocation}: status=${keyRes.status}`
    );
  }

  const smRes = await fetch(sitemapUrl);
  if (!smRes.ok) {
    throw new Error(`Failed to fetch sitemap ${sitemapUrl}: ${smRes.status}`);
  }
  const xml = await smRes.text();
  const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
  const urlList = [...new Set(locs)].slice(0, 10000);

  if (urlList.length === 0) {
    throw new Error("No <loc> URLs found in sitemap.xml");
  }

  const payload = {
    host: new URL(urlList[0]).host,
    key,
    keyLocation,
    urlList,
  };

  if (dryRun) {
    console.log(
      `INDEXNOW_DRY_RUN=true KEY_OK=true COUNT=${payload.urlList.length} HOST=${payload.host}`
    );
    return;
  }

  const submitRes = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  const respText = await submitRes.text();
  if (!submitRes.ok) {
    throw new Error(
      `IndexNow submission failed (${submitRes.status}): ${respText}`
    );
  }

  console.log(
    `INDEXNOW_SUBMITTED=true STATUS=${submitRes.status} COUNT=${payload.urlList.length}`
  );
}

run().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
