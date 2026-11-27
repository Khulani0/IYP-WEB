export function GET() {
  return new Response(`User-agent: *\nAllow: /\nDisallow: /search/\n\nSitemap: https://www.independentyouthpress.org.za/sitemap-index.xml\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
