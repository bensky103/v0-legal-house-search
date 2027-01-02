import type { MetadataRoute } from "next"
import { cities, projectTypes, contractors, contractorsWithSearchClicks } from "@/lib/seo-locations"
import { defects } from "@/lib/defects"
import { services } from "@/lib/services"
import { getProjectCities } from "@/lib/projects"
import { videos } from "@/lib/videos"
import { videoSlug } from "@/lib/video-pages"

export default function sitemap(): MetadataRoute.Sitemap {
  // Fixed content-update date — avoids signalling "everything changed" to Google on every deploy.
  // Bumped 2026-07-18 after rebalancing internal links between city pages (tail cities like רמלה
  // were near-orphaned), to prompt Google to re-crawl and re-evaluate pages stuck in
  // "discovered/crawled - currently not indexed". Bumped again 2026-08-14 with the
  // report-anatomy article and its field photos, 2026-08-27 with the hidden-mold
  // detection article and its field photos, 2026-09-21 with the thermal-bridge
  // article and its field photos, and 2026-10-09 when the 510-word site index came
  // off every leaf page - that one genuinely did change the body of every page on
  // the site, which is the case this date exists for. Bumped again 2026-10-18 with
  // the IS 1555 substrate-moisture article, its lab result and its field photo, and
  // 2026-11-09 when the credential and court-evidence wording changed on every page.
  const LAST_UPDATED = new Date("2026-11-09")

  // Video pages carry their own, later date: they were last crawled 2026-06-29 —
  // before the de-duplication fix (2026-07-21) and before the depth content in
  // lib/video-content.ts (2026-08-11). With the shared LAST_UPDATED they were
  // still advertised as unchanged since 2026-07-18, so nothing prompted Google to
  // re-crawl and re-evaluate them. Bumped again 2026-09-13 (one VideoObject per
  // page, plus a duration), 2026-09-19 (player domain and thumbnail size) and
  // 2026-10-08 (the last two videos standing on an intro alone got their checks
  // and FAQ) and 2026-11-09 (credential and court-evidence wording), as Google
  // re-reads markup on a page it already has only once lastmod says it moved.
  const VIDEOS_UPDATED = new Date("2026-11-09")

  const cityPages: MetadataRoute.Sitemap = cities.map((city) => ({
    url: `https://www.legalbedek.co.il/bedek-bayit/${city.slug}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "monthly",
    priority: 0.8,
  }))

  // Dedicated service pages (P8) — high priority core service landing pages.
  const dedicatedServicePages: MetadataRoute.Sitemap = services.map((s) => ({
    url: `https://www.legalbedek.co.il/services/${s.slug}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "monthly",
    priority: 0.9,
  }))

  // Project-type pages also live under /services
  // Four project types are also dedicated services; listing them twice repeats the URL.
  const servicePages: MetadataRoute.Sitemap = projectTypes.filter((p) => !services.some((s) => s.slug === p.slug)).map((p) => ({
    url: `https://www.legalbedek.co.il/services/${p.slug}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "monthly",
    priority: 0.8,
  }))

  const contractorPages: MetadataRoute.Sitemap = contractors
    .filter((c) => contractorsWithSearchClicks.has(c.slug))
    .map((c) => ({
      url: `https://www.legalbedek.co.il/bedek-bayit/kablan/${c.slug}`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    }))

  const defectPages: MetadataRoute.Sitemap = defects.map((d) => ({
    url: `https://www.legalbedek.co.il/likuyey-bniya/${d.slug}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "monthly",
    priority: 0.7,
  }))

  const projectCityPages: MetadataRoute.Sitemap = getProjectCities().map((c) => ({
    url: `https://www.legalbedek.co.il/projects/${c.slug}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "monthly",
    priority: 0.7,
  }))

  // A video published after that sweep is newer than it, so it keeps its own date
  // rather than being advertised as older than it actually is.
  const videoPages: MetadataRoute.Sitemap = videos.map((v) => {
    const uploaded = new Date(v.uploadDate)
    return {
      url: `https://www.legalbedek.co.il/videos/${videoSlug(v)}`,
      lastModified: uploaded > VIDEOS_UPDATED ? uploaded : VIDEOS_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }
  })

  return [
    {
      url: "https://www.legalbedek.co.il",
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://www.legalbedek.co.il/bedek-bayit",
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://www.legalbedek.co.il/bedek-bayit/kablan",
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://www.legalbedek.co.il/likuyey-bniya",
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://www.legalbedek.co.il/projects",
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://www.legalbedek.co.il/services",
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...cityPages,
    ...dedicatedServicePages,
    ...servicePages,
    ...contractorPages,
    ...defectPages,
    ...projectCityPages,
    ...videoPages,
    // /blog is intentionally absent: it renders the same article list as /articles and
    // now canonicalises into it. Advertising a canonicalised duplicate in the sitemap
    // asks Google to crawl a URL it has been told not to index.
    {
      url: "https://www.legalbedek.co.il/articles",
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/mehir-bedek-bayit",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/checklist-bedek-bayit",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.legalbedek.co.il/doch-ledugma",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/doch-ledugma-mefurat",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/about",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://www.legalbedek.co.il/mediniyut-pratiyut",
      lastModified: LAST_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://www.legalbedek.co.il/gallery",
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/videos",
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/ezorei-sherut",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.legalbedek.co.il/articles/bedek-bayit-dira-hadasha",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/bedek-bayit-nofei-ben-shemen",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/bedek-bayit-dira-yad-shniya",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/matai-lehazmin-bedek-bayit",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/chok-hamkar-dirot",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/tikaney-instalatzia-bedek-bayit",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/tzilum-kavim-bdikat-tzanrat",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/taken-789-stiyot-mutarot",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.legalbedek.co.il/articles/mehandes-bedek-bayit",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/protokol-mesira",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/giliti-likui-bedira-mi-achrai",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/itum-gagot-bedek-bayit",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/aluminium-zigug-bedek-bayit",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/bdikat-zchuchit-zigug-bedek-bayit",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/likuyey-ritzuf-bedek-bayit",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/bdikat-mamad-bedek-bayit",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/likuyey-tiyach-tzeva-bedek-bayit",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/likuyey-chashmal-bedek-bayit",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/likuyey-mitbach-negarut-bedek-bayit",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/bdikat-mizug-avir-bedek-bayit",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.legalbedek.co.il/articles/bdikat-dud-shemesh-bedek-bayit",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.legalbedek.co.il/articles/alut-tikun-likuyey-bniya",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/hanmakhat-tikra-godel-cheder",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/bdikat-maake-dira-hadasha",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/bdikat-mirpeset-dira-hadasha",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/bdikat-chipuyey-chutz-dira-hadasha",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/bdikat-delet-knisa-dira",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/bdikat-chashmal-tikshoret-dira",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/likuyey-ritzuf-mishakim",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/gibenet-ritzuf-hadbakat-ariachim",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/retivut-eliya-kapilarit",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/hefreshey-govah-bein-ariachim",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/mah-kolel-doch-bedek-bayit",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/chadirat-tzanrat-gag-lelo-sharvul",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/itum-karka-shipua-sviv-bayit-prati",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/itur-ovesh-samuy-bedek-bayit",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/stimot-biyuv-pesolet-bniya-bedek-bayit",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/taken-1920-tiyach-stiyot-mutarot",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/gsharim-termiim-taken-1045-ovesh",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/techulat-retivut-ritzuf-taken-1555",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      // Its own date rather than a bump of LAST_UPDATED: this article is new, but
      // it did not change the body of every page on the site, and that is what the
      // shared constant claims when it moves. A new URL gets crawled on its own.
      url: "https://www.legalbedek.co.il/articles/itur-nezilot-bedek-bayit",
      lastModified: new Date("2026-12-16"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      // Same reasoning as the entry above: a new article gets its own date rather
      // than a bump of LAST_UPDATED, which would claim every page on the site
      // changed.
      url: "https://www.legalbedek.co.il/articles/yibush-acharei-nezek-mayim",
      lastModified: new Date("2026-12-31"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.legalbedek.co.il/articles/likuyey-misgarot-mamad-bedek-bayit",
      lastModified: new Date("2027-01-02"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    // NOTE: the article list above is written out by hand while lib/articles.ts is
    // the registry everything else reads. An article added to the registry does not
    // reach this file on its own - this entry was missing until the built sitemap was
    // diffed against the registry. Worth generating from `articles` here, except that
    // the entries carry two different priorities (0.8 and 0.7) that a plain map would
    // flatten.
  ]
}
