import { videos, videoThumbLarge, videoEmbedUrl } from "@/lib/videos"
import { israelDateTime } from "@/lib/israel-datetime"
import { videoSlug } from "@/lib/video-pages"

// Google video sitemap. Lists every embedded YouTube video under the page it
// appears on, so the videos are discoverable for Google video rich results.
// https://developers.google.com/search/docs/crawling-indexing/sitemaps/video-sitemaps

export const dynamic = "force-static"

const SITE = "https://www.legalbedek.co.il"

// Date the video markup on these pages last changed. Bump it whenever that
// markup changes - <lastmod> is what moves a page Google already crawled back
// up the re-crawl queue.
// 2026-09-13: one VideoObject per page, plus a duration.
// 2026-09-19: the player moved off youtube-nocookie.com onto youtube.com and the
// declared thumbnail went from 480x360 to 1280x720.
const MARKUP_REVISED = "2026-10-08"

// Each video has its own dedicated landing page.
function pageUrl(v: (typeof videos)[number]): string {
  return `${SITE}/videos/${videoSlug(v)}`
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

export function GET() {
  // Group videos by the page they appear on.
  const byPage = new Map<string, typeof videos>()
  for (const v of videos) {
    const url = pageUrl(v)
    const list = byPage.get(url) ?? []
    list.push(v)
    byPage.set(url, list)
  }

  const urlEntries = Array.from(byPage.entries())
    .map(([url, vids]) => {
      const videoTags = vids
        .map(
          (v) =>
            `    <video:video>\n` +
            `      <video:thumbnail_loc>${escapeXml(videoThumbLarge(v))}</video:thumbnail_loc>\n` +
            `      <video:title>${escapeXml(v.title)}</video:title>\n` +
            `      <video:description>${escapeXml(v.description)}</video:description>\n` +
            `      <video:player_loc>${escapeXml(videoEmbedUrl(v.id))}</video:player_loc>\n` +
            `      <video:duration>${v.durationSeconds}</video:duration>\n` +
            `      <video:publication_date>${israelDateTime(v.uploadDate)}</video:publication_date>\n` +
            `      <video:family_friendly>yes</video:family_friendly>\n` +
            `    </video:video>`,
        )
        .join("\n")
      const lastmod = vids.map((v) => v.uploadDate).concat(MARKUP_REVISED).sort().at(-1)
      return (
        `  <url>\n` +
        `    <loc>${escapeXml(url)}</loc>\n` +
        `    <lastmod>${lastmod}</lastmod>\n` +
        `${videoTags}\n` +
        `  </url>`
      )
    })
    .join("\n")

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n` +
    `        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n` +
    `${urlEntries}\n` +
    `</urlset>`

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  })
}
