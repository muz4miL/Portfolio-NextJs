const baseUrl = "https://muzamil.example.com"; // replace with your production domain

function generateSiteMap() {
  const staticUrls = ["/", "/projects", "/resume", "/contact"];

  const urls = staticUrls.map((path) => {
    return `  <url>\n    <loc>${baseUrl}${path}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`;
  });

  // Optionally include project anchors as separate entries if you want
  // (Sitemap doesn't support fragments, so include main /projects page only)

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join(
    "\n"
  )}\n</urlset>`;
}

export async function GET() {
  const sitemap = generateSiteMap();

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
