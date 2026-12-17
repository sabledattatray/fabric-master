import fs from 'fs';
import { execSync } from 'child_process';

const BASE_URL = 'https://fabric.dattasable.com';
let TODAY = '2026-12-17';
try {
  const gitDate = execSync('git log -1 --format=%cs', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(gitDate)) TODAY = gitDate;
} catch {
  // Fallback to pinned release date if git metadata is unavailable
}

const articlesFile = fs.readFileSync('src/data/articles.ts', 'utf8');
const referenceIds = new Set(["what-is-microsoft-fabric-capacity","what-is-a-capacity-unit","what-is-throttling","how-reserved-capacity-works","enterprise-sizing-guide","common-mistakes","f2-vs-f4","f8-vs-f16","f32-vs-f64","f64-vs-f128","f128-vs-f256","power-bi-premium-vs-fabric","f2-vs-f64"]);
const docIds = [...articlesFile.matchAll(/id:\s*"([^"]+)"/g)].map(m => m[1]).filter(id => !referenceIds.has(id));

const blogFiles = ['src/data/blog-posts.ts', 'src/data/blog-posts-expansion.ts'];

// Extract rich blog metadata: slug + updatedAt + featuredImage + imageAlt + title
const blogPosts = blogFiles.flatMap(file => {
  const src = fs.readFileSync(file, 'utf8');
  // Match each blog post object block
  const blocks = src.split(/(?=\{\s*\n\s*slug:)/);
  return blocks
    .map(block => {
      const slug = (block.match(/slug:\s*"([^"]+)"/) || [])[1];
      const updatedAt = (block.match(/updatedAt:\s*"([^"]+)"/) || [])[1];
      const featuredImage = (block.match(/featuredImage:\s*"([^"]+)"/) || [])[1];
      const imageAlt = (block.match(/imageAlt:\s*"([^"]+)"/) || [])[1];
      const title = (block.match(/title:\s*"([^"]+)"/) || [])[1];
      return slug ? { slug, updatedAt, featuredImage, imageAlt, title } : null;
    })
    .filter(Boolean);
});

const fskusFile = fs.readFileSync('src/data/fskus.ts', 'utf8');
const skuSlugs = [...fskusFile.matchAll(/slug:\s*"([^"]+)"/g)].map(m => m[1]);

const comparisonsFile = fs.readFileSync('src/data/comparisons.ts', 'utf8');
const comparisonSlugs = [...comparisonsFile.matchAll(/slug:\s*"([^"]+)"/g)].map(m => m[1]);

// Category A & B Indexable Static Routes Only (Excludes Category C & D utility/experimental noindex routes)
const indexableStaticRoutes = [
  { url: '', priority: '1.0', changefreq: 'weekly', lastmod: TODAY },
  { url: 'wizard', priority: '0.9', changefreq: 'monthly' },
  { url: 'cost-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: 'reserved-savings', priority: '0.9', changefreq: 'monthly' },
  { url: 'spark-estimator', priority: '0.8', changefreq: 'monthly' },
  { url: 'power-bi-capacity', priority: '0.8', changefreq: 'monthly' },
  { url: 'pricing', priority: '0.8', changefreq: 'monthly' },
  { url: 'fsku-comparisons', priority: '0.8', changefreq: 'monthly' },
  { url: 'observability', priority: '0.9', changefreq: 'monthly' },
  { url: 'docs', priority: '0.8', changefreq: 'weekly' },
  { url: 'blog', priority: '0.9', changefreq: 'weekly', lastmod: TODAY },
  { url: 'methodology', priority: '0.8', changefreq: 'monthly', lastmod: TODAY },
  { url: 'glossary', priority: '0.8', changefreq: 'monthly', lastmod: TODAY },
  { url: 'tco', priority: '0.8', changefreq: 'monthly', lastmod: TODAY },
  { url: 'migration-planner', priority: '0.8', changefreq: 'monthly', lastmod: TODAY },
  { url: 'changelog', priority: '0.6', changefreq: 'monthly', lastmod: TODAY },
  { url: 'roadmap', priority: '0.6', changefreq: 'monthly', lastmod: TODAY },
  { url: 'publications', priority: '0.9', changefreq: 'weekly', lastmod: TODAY },
  { url: 'publications/fabric-iq-semantic-models-ai-agents-mcp', priority: '0.8', changefreq: 'monthly', lastmod: TODAY },
  { url: 'community', priority: '0.8', changefreq: 'weekly', lastmod: TODAY },
  { url: 'community/discussions', priority: '0.7', changefreq: 'monthly', lastmod: TODAY },
  { url: 'community/solutions', priority: '0.7', changefreq: 'monthly', lastmod: TODAY },
  { url: 'authors/datta-sable', priority: '0.8', changefreq: 'monthly', lastmod: TODAY },
  { url: 'governance', priority: '0.8', changefreq: 'monthly', lastmod: TODAY },
  { url: 'certifications', priority: '0.9', changefreq: 'monthly', lastmod: TODAY },
  { url: 'about', priority: '0.7', changefreq: 'monthly' }
];

let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
`;

// Add Category A static routes
for (const route of indexableStaticRoutes) {
  const path = route.url ? `/${route.url}` : '';
  sitemap += `  <url>
    <loc>${BASE_URL}${path}</loc>
    ${route.lastmod ? `<lastmod>${route.lastmod}</lastmod>\n    ` : ''}<changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>
`;
}

// Add Category A F-SKU routes
for (const slug of skuSlugs) {
  sitemap += `  <url>
    <loc>${BASE_URL}/fsku/${slug}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
`;
}

// Add Category A Comparison routes
for (const slug of comparisonSlugs) {
  sitemap += `  <url>
    <loc>${BASE_URL}/compare/${slug}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
`;
}

// Add Category A Documentation routes
for (const id of docIds) {
  sitemap += `  <url>
    <loc>${BASE_URL}/docs/${id}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
`;
}

// Add indexable editorial blog posts with lastmod + image sitemap
for (const post of blogPosts) {
  const imgUrl = post.featuredImage ? `${BASE_URL}${post.featuredImage}` : null;
  sitemap += `  <url>
    <loc>${BASE_URL}/blog/${post.slug}</loc>
    <lastmod>${post.updatedAt || TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>${imgUrl ? `
    <image:image>
      <image:loc>${imgUrl}</image:loc>
      <image:caption>${(post.imageAlt || post.title || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</image:caption>
      <image:title>${(post.title || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</image:title>
    </image:image>` : ''}
  </url>
`;
}

sitemap += `</urlset>`;

fs.writeFileSync('public/sitemap.xml', sitemap);
console.log(`Sitemap generated successfully containing ${indexableStaticRoutes.length + skuSlugs.length + comparisonSlugs.length + docIds.length + blogPosts.length} INDEXABLE Category A URLs (filtered out utility/experimental noindex routes)!`);
