import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";
import { localeConfig, origin, routeLastModified, routePath, seoTitles } from "./site-data.mjs";

const root = process.cwd();

function outputFile(locale, routeId) {
  const path = routePath(locale, routeId);
  return path === "/" ? join(root, "index.html") : join(root, path.slice(1), "index.html");
}

async function generatedPage(locale, routeId) {
  return readFile(outputFile(locale, routeId), "utf8");
}

const expectations = {
  en: {
    brand: { title: ["TPK Park", "Kinrara Industrial Park"], body: ["Taman Perindustrian Kinrara", "Home &amp; Living", "Automotive", "Lifestyle"] },
    profile: { title: ["Wong Shung Yen", "TPK Park"], body: ["Managing Director, TPK Park", "Selected media and public record"] },
    leasing: { title: ["Rent", "Puchong", "TPK Park"], body: ["Commercial &amp; Industrial Property for Rent in Puchong", "Jalan TPK 2/8", "Jalan TPK 2/4"] }
  },
  ms: {
    brand: { title: ["TPK Park", "Taman Perindustrian Kinrara"], body: ["Taman Perindustrian Kinrara", "Home &amp; Living", "Automotif", "Lifestyle"] },
    profile: { title: ["Wong Shung Yen", "TPK Park"], body: ["Pengarah Urusan, TPK Park", "Pilihan media dan rekod awam"] },
    leasing: { title: ["Disewa", "Puchong", "TPK Park"], body: ["Komersial &amp; Perindustrian", "Jalan TPK 2/8", "Jalan TPK 2/4"] }
  },
  zh: {
    brand: { title: ["TPK Park", "蒲种金銮工业园"], body: ["Taman Perindustrian Kinrara", "家居生活", "汽车服务", "生活品味"] },
    profile: { title: ["黄松延", "Wong Shung Yen", "TPK Park"], body: ["TPK Park（金銮工业园）董事经理", "精选媒体与公开记录"] },
    leasing: { title: ["出租", "蒲种", "TPK Park"], body: ["蒲种商业与工业单位出租", "Jalan TPK 2/8", "Jalan TPK 2/4"] }
  }
};

test("brand pages retain brand and place ownership without becoming leasing landing pages", async () => {
  for (const locale of Object.keys(localeConfig)) {
    const expected = expectations[locale].brand;
    const html = await generatedPage(locale, "home");
    for (const term of expected.title) assert.ok(seoTitles[locale].home.includes(term), `${locale} home title lost ${term}`);
    for (const term of expected.body) assert.ok(html.includes(term), `${locale} home page lost ${term}`);
    assert.doesNotMatch(seoTitles[locale].home, /for rent|disewa|出租/i, `${locale} home title became leasing-led`);
    assert.ok(html.includes(`href="${routePath(locale, "leasing")}"`), `${locale} home page lost its additive leasing path`);
  }
});

test("LinkedIn follows the professional background on each Leadership page", async () => {
  const labels = { en: "View LinkedIn profile", ms: "Lihat profil LinkedIn", zh: "查看领英个人档案" };
  const href = 'href="https://www.linkedin.com/in/wong-shung-yen/"';
  for (const [locale, label] of Object.entries(labels)) {
    const html = await generatedPage(locale, "profile");
    assert.equal(html.split(href).length - 1, 1, `${locale} expected one LinkedIn link`);
    const timeline = html.indexOf('class="timeline"');
    const background = html.slice(timeline, html.indexOf("</section>", timeline));
    const lastRow = background.lastIndexOf("</article>");
    const link = background.indexOf(href);
    assert.ok(lastRow !== -1 && link > lastRow, `${locale} LinkedIn must follow the professional background rows`);
    assert.ok(background.slice(link, background.indexOf("</a>", link)).includes(label), `${locale} LinkedIn label mismatch`);
  }
});

test("the three Leadership pages link their research interests to Wong Shung Yen’s ORCID record", async () => {
  const labels = { en: "Research interests", ms: "Minat penyelidikan", zh: "研究兴趣" };
  const sitemap = await readFile(join(root, "sitemap.xml"), "utf8");
  for (const [locale, label] of Object.entries(labels)) {
    const html = await generatedPage(locale, "profile");
    const research = html.match(/<section [^>]*id="research-interests"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(research?.includes(label) && research.includes("UTAR"), `${locale} research interests missing`);
    assert.equal(html.split('href="https://orcid.org/0009-0000-1347-1117"').length - 1, 1);
    assert.ok(research.includes('href="https://orcid.org/0009-0000-1347-1117"'));
    const timeline = html.indexOf('class="timeline"');
    assert.ok(timeline !== -1 && timeline < html.indexOf(research));
    assert.ok(html.indexOf(research) < html.indexOf(`href="${routePath(locale, "profile")}jade-exhibition-2024/"`));
    assert.ok(sitemap.includes(`<loc>${origin}${routePath(locale, "profile")}</loc>\n    <lastmod>${routeLastModified.profile}</lastmod>`));
  }
});

test("personal-profile visibility remains a distinct, indexable search track", async () => {
  for (const locale of Object.keys(localeConfig)) {
    const expected = expectations[locale].profile;
    const html = await generatedPage(locale, "profile");
    for (const term of expected.title) assert.ok(seoTitles[locale].profile.includes(term), `${locale} profile title lost ${term}`);
    for (const term of expected.body) assert.ok(html.includes(term), `${locale} profile page lost ${term}`);
    assert.ok(html.includes(`href="${routePath(locale, "publicRecord")}"`), `${locale} profile page lost its public-record path`);
    assert.doesNotMatch(seoTitles[locale].profile, /for rent|disewa|出租/i, `${locale} profile title became leasing-led`);
  }
});

test("leasing pages add high-intent Puchong property visibility without replacing other tracks", async () => {
  for (const locale of Object.keys(localeConfig)) {
    const expected = expectations[locale].leasing;
    const html = await generatedPage(locale, "leasing");
    for (const term of expected.title) assert.ok(seoTitles[locale].leasing.includes(term), `${locale} leasing title lost ${term}`);
    for (const term of expected.body) assert.ok(html.includes(term), `${locale} leasing page lost ${term}`);
    for (const routeId of ["leasingShop", "leasingDetached", "leasingSemiDetached"]) {
      assert.ok(html.includes(`href="${routePath(locale, routeId)}"`), `${locale} leasing hub lost ${routeId}`);
    }
  }
});
