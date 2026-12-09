#!/usr/bin/env node
/**
 * Fetches all URLs from https://cpnsbisa.com/sitemap.xml and submits them
 * to IndexNow (Bing, Yandex, DuckDuckGo, ChatGPT Search, Perplexity).
 */

const HOST = "cpnsbisa.com";
const KEY = "c7b94e2a8f154d0c9a3e6b218d4f7a52";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;

async function main() {
  const xmlRes = await fetch(SITEMAP_URL);
  if (!xmlRes.ok) {
    throw new Error(`Failed to fetch sitemap: HTTP ${xmlRes.status}`);
  }
  const xml = await xmlRes.text();
  const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1].trim()).filter(
    (u) => u.startsWith(`https://${HOST}/`)
  );

  if (urls.length === 0) {
    throw new Error("No URLs found in sitemap.xml");
  }

  const keyRes = await fetch(KEY_LOCATION);
  const keyText = (await keyRes.text()).trim();
  if (!keyRes.ok || keyText !== KEY) {
    throw new Error(`IndexNow key file verification failed at ${KEY_LOCATION} (HTTP ${keyRes.status})`);
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  };

  const res = await fetch("https://api.indexnow.org/IndexNow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });
  const body = await res.text();
  console.log(`IndexNow submitted ${urls.length} URLs -> HTTP ${res.status} ${body.slice(0, 200)}`);
  if (res.status !== 200 && res.status !== 202) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
