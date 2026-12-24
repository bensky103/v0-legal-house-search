import { permanentRedirect } from "next/navigation"

// /blog no longer renders anything. It used to render the same article list as
// /articles — the two measured ~97% identical — and carried a canonical pointing at
// /articles to consolidate them. Google accepted that and filed the page under
// "alternate page with proper canonical tag", so the consolidation worked, but it
// still cost a full fetch and render on every crawl of a page nothing on this site
// links to (zero internal links). A redirect buys the same consolidation in one
// cheap response.
//
// The page also hosted a third-party blog widget whose 30 posts were addressed as
// /blog?post=<slug>. The legacy redirect below catches every ?post= value, so those
// posts had already been unreachable: each card bounced to /articles. The owner chose
// to drop the widget rather than exempt its slugs — the posts were client-rendered and
// therefore never indexable, and their topics overlap the articles already on the site.

const legacyPostRedirects: Record<string, string> = {
  "8-electrical-defects-in-new-apartments": "/articles/likuyey-chashmal-bedek-bayit",
  "chavat-daat-mumche-likuyey-bniya": "/services/chavat-daat-mumche",
  "lemi-meyuadim-sherutei-bdikat-bniya": "/articles/matai-lehazmin-bedek-bayit",
  "eich-bodkim-beayot-itum-badira": "/articles/itum-gagot-bedek-bayit",
  "eich-mezahim-likuyey-bniya": "/likuyey-bniya",
  "betichut-mivnim-lifnei-kniya-mesira-shiputz": "/services/bedek-bayit-lifnei-kniya",
  "pitzui-al-likuyei-bniya": "/articles/giliti-likui-bedira-mi-achrai",
  "likuyei-bniya-badira-matai-bodkim": "/articles/matai-lehazmin-bedek-bayit",
  "professional-building-inspections-before-purchase": "/services/bedek-bayit-lifnei-kniya",
  "bedek-bayit-lifnei-kniyat-dira": "/services/bedek-bayit-lifnei-kniya",
  "ma-haalut-shel-bedek-bayit": "/mehir-bedek-bayit",
  "ma-livdok-beprotocol-mesira-dira": "/articles/protokol-mesira",
  "matay-mazminim-bedek-bayit": "/articles/matai-lehazmin-bedek-bayit",
  "ma-bodek-mehandes-badira": "/articles/mehandes-bedek-bayit",
  "how-to-check-moisture-in-walls": "/likuyey-bniya/retivut",
  "bedikat-retivut-lifnei-kniyat-dira": "/likuyey-bniya/retivut",
  "איך-לבחור-מומחה-בדק-בית": "/articles/mehandes-bedek-bayit",
  "bedek-bayit-kablan-lifnei-mesira": "/services/bedek-bayit-lifnei-mesira",
  "does-insurance-cover-water-damage": "/likuyey-bniya/retivut",
  "madric-le-bhhirat-bedek-bayit-artzi": "/articles/mehandes-bedek-bayit",
  "bedikat-konstruktsia-lebeit-prati": "/services/bdikat-bayit-prati",
  "mahi-achrayut-kablan": "/articles/chok-hamkar-dirot",
  "bedek-bayit-lifnei-iklus": "/services/bedek-bayit-lifnei-mesira",
  "takanei-bniya-ma-livdok-lifnei-kniyat-dira": "/services/bedek-bayit-lifnei-kniya",
  "bedikat-itum-miktzoit-matai-hi-nechutza": "/articles/itum-gagot-bedek-bayit",
  "ech-lehitkonen-lemsirat-dira-mekablan": "/articles/protokol-mesira",
  "bedikat-neches-vaad-habayit": "/services/itur-likuyey-bniya",
  "counter-expert-opinion": "/services/chavat-daat-mumche",
  "eich-leater-sdakim-mesukanim-bekirot": "/likuyey-bniya/sdakim",
  "havt-daat-negdit-lekablan": "/services/chavat-daat-mumche",
  "mi-meshalem-al-bdikat-likuyim": "/articles/giliti-likui-bedira-mi-achrai",
  "eich-leareer-al-doch-likuyim": "/services/chavat-daat-mumche",
  "eich-likro-doch-likuyim": "/articles/mah-kolel-doch-bedek-bayit",
  "bedikat-btihut-mivne-magurim": "/services/itur-likuyey-bniya",
  "bedek-bayit-le-bayit-prati": "/services/bdikat-bayit-prati",
  "6-simanei-keshel-bitum-gagot": "/articles/itum-gagot-bedek-bayit",
  "bedikat-mesira-mikablan": "/services/bedek-bayit-lifnei-mesira",
  "dugma-ledoh-likuyim-badira": "/doch-ledugma",
  "10-simanei-רטיבות-smuya": "/likuyey-bniya/retivut",
  "eich-lehithnahel-mul-kablan-al-likuyim": "/articles/giliti-likui-bedira-mi-achrai",
  "takanei-itum-badira-ma-livdok": "/likuyey-bniya/itum",
  "bedek-bayit-mul-pikuach-bniya": "/services/itur-likuyey-bniya",
  "psak-din-likuyim": "/services/chavat-daat-beit-mishpat",
  "private-opinion-vs-insurance": "/services/chavat-daat-mumche",
  "ma-hahavdel-ben-shamai-lemehandes": "/articles/mehandes-bedek-bayit",
  "bedek-bayit-le-dira-yad-shniya": "/services/bdikat-dira-yad-shniya",
  "madric-lebdikat-tzaneret-bedira-kayemet": "/articles/tikaney-instalatzia-bedek-bayit",
  "ma-kolelet-chavat-daat-negdit": "/services/chavat-daat-mumche",
  "hovat-daat-mumche-lebeit-mishpat": "/services/chavat-daat-beit-mishpat",
  "shirutei-likuyei-bniya-matai-nidrashim": "/services/itur-likuyey-bniya",
  "matai-osim-bedek-bait-ledira-chadasha": "/articles/matai-lehazmin-bedek-bayit",
  "bedikat-dira-acharei-mesira-mikablan": "/articles/giliti-likui-bedira-mi-achrai",
}

/**
 * Every /blog URL redirects. A known legacy ?post= slug goes to the page that covers
 * its topic; anything else — an unknown slug, or /blog with no query at all — goes to
 * the article index.
 *
 * The redirect lives here rather than in next.config so the ?post= query is not carried
 * onto the destination URL.
 */
export default function BlogPage({ searchParams }: { searchParams: { post?: string | string[] } }) {
  const post = searchParams.post
  const slug = Array.isArray(post) ? post[0] : post
  permanentRedirect((slug && legacyPostRedirects[slug]) || "/articles")
}
