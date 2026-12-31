import { createServer } from 'vite';
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';

const origin = 'https://www.julianwortelboer.com';
const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const rssLink = '<link rel="alternate" type="application/rss+xml" title="Julian Wortelboer Padel Insights" href="https://www.julianwortelboer.com/feed.xml">';
try {
  const { articles, articleBySlug } = await server.ssrLoadModule('/src/articleData.ts');
  const routes = new Map([['/', 'index.html']]);
  const config = JSON.parse(await readFile('vercel.json', 'utf8'));
  for (const route of config.rewrites) routes.set(route.source, route.destination.slice(1));
  for (const [path, file] of routes) {
    // Dedicated static welcome page is copied from public/ by Vite and needs no React prerender.
    if (path === '/about-julian-wortelboer' || path === '/newsletter/welcome' || path === '/padel-club-investment-guide') continue;
    let html = await readFile(`dist/${file}`, 'utf8');
    if (path.startsWith('/padel-club-growth-roadmap')) {
      html = html.replace('</head>', `${rssLink}</head>`);
      await writeFile(`dist/${file}`, html);
      continue;
    }
    const module = path === '/padel-coach-certification' ? 'CertificationPage' : path === '/' ? 'App' : path === '/contact' ? 'ContactPage' : path === '/padel-coaching-miami' ? 'CoachingPage' : path === '/insights' ? 'InsightsPage' : path === '/newsletter' ? 'NewsletterPage' : 'ArticlePage';
    const { default: Component } = await server.ssrLoadModule(`/src/${module}.tsx`);
    const body = renderToString(createElement(Component, { pathname: path }));
    if (path !== '/') html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '');
    html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
    // These pages have no stateful controls: full HTML and CSS provide all functionality.
    // Avoid re-rendering the same content and downloading the entire article collection.
    html = html.replace(/<script type="module"[^>]*>[\s\S]*?<\/script>/g, '').replace(/<link rel="modulepreload"[^>]*>/g, '');
    if (path.startsWith('/insights/')) {
      if (!html.includes('name="twitter:site"')) html = html.replace('</head>', '<meta name="twitter:site" content="@julianw10"></head>');
      const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/' }, { '@type': 'ListItem', position: 2, name: 'Insights', item: origin + '/insights' }, { '@type': 'ListItem', position: 3, name: articleBySlug[path.split('/').pop()].title, item: origin + path }] };
      html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(breadcrumb)}</script></head>`);
    }
    html = html.replace('</head>', `${rssLink}</head>`);
    await writeFile(`dist/${file}`, html);
  }
  const { default: About } = await server.ssrLoadModule('/src/AboutPage.tsx');
  const home = await readFile('dist/index.html', 'utf8');
  const css = home.match(/<link rel="stylesheet"[^>]*>/g).join('');
  const title = 'About Julian Wortelboer | Padel Club Consultant & Master Coach';
  const description = 'Meet Julian Wortelboer, Chief Padel Officer & Business Development at ICON Padel Club, Padel Master Coach and Co-Founder of Padel Smash Academy and Padel Smash TV.';
  const aboutSchema = { '@context': 'https://schema.org', '@type': 'ProfilePage', '@id': origin + '/about-julian-wortelboer#profile-page', url: origin + '/about-julian-wortelboer', name: title, description, dateModified: '2026-12-30', inLanguage: 'en-US', isPartOf: { '@id': origin + '/#website' }, mainEntity: { '@type': 'Person', '@id': origin + '/#julian-wortelboer', name: 'Julian Wortelboer', alternateName: ['Julián Wortelboer', 'Julian Wortelboer Padel Master Coach'], url: origin + '/', image: origin + '/assets/julian-portrait.webp', description: "Julian Wortelboer is a Miami-based certified Padel Master Coach, Chief Padel Officer & Business Development at ICON Padel Club, padel club consultant, coach educator and author with more than 25 years of racquet-sports leadership. He is Co-Founder of Padel Smash Academy and Padel Smash TV.", jobTitle: ["Chief Padel Officer & Business Development","Co-Founder of Padel Smash Academy & Padel Smash TV","Padel Master Coach","Padel Club Consultant","Padel Coach Educator","Author"], worksFor: {"@type":"Organization","name":"ICON Padel Club","url":"https://iconpadelclub.com/"}, affiliation: [{"@type":"Organization","name":"Padel Smash Academy","url":"https://padelsmashgroup.com/"},{"@type":"Organization","name":"Padel Smash TV","url":"https://www.youtube.com/@padelsmashtv"}], knowsAbout: ["Padel club development","Padel club operations","Padel club management","How to run a padel club","Padel club director leadership","Padel programming","Padel coaching","Padel coaching tips","Padel player development","Padel club hospitality","Private padel coaching in Miami","Coach development","Racquet sports leadership","Coach education and certification","Business development","Budget management","Team leadership","Member experience","Sports management","AI for padel clubs"], sameAs: ["https://www.linkedin.com/in/julianwortelboer/","https://www.instagram.com/julianwortelboer/","https://x.com/julianw10","https://substack.com/@julianwortelboer","https://www.facebook.com/profile.php?id=61565957474782"], subjectOf: [{"@type":"CreativeWork","name":"The Padel Playbook on Substack","url":"https://julianwortelboer.substack.com/","author":{"@id":"https://www.julianwortelboer.com/#julian-wortelboer"}}, { '@type': 'Article', name: 'Julian Wortelboer Interview: How Ultra Club Is Shaping the Future of Padel in the US', url: 'https://padelbusinessmagazine.com/p/julian-wortelboer-interview-ultra-club-s-chief-padel-officer-on-growing-through-innovation' }] } };
  const aboutImage = origin + '/assets/julian-hero.jpg';
  await writeFile('dist/about.html', `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><meta name="description" content="${escape(description)}"><meta name="author" content="Julian Wortelboer"><meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1"><link rel="canonical" href="${origin}/about-julian-wortelboer"><link rel="icon" href="/assets/jw-logo.webp" type="image/webp"><meta property="og:type" content="profile"><meta property="og:site_name" content="Julian Wortelboer"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${origin}/about-julian-wortelboer"><meta property="og:image" content="${aboutImage}"><meta property="og:image:alt" content="Julian Wortelboer coaching on a padel court"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:site" content="@julianw10"><meta name="twitter:creator" content="@julianw10"><meta name="twitter:title" content="${escape(title)}"><meta name="twitter:description" content="${escape(description)}"><meta name="twitter:image" content="${aboutImage}">${rssLink}${css}<script type="application/ld+json">${JSON.stringify(aboutSchema)}</script></head><body>${renderToString(createElement(About))}</body></html>`);
  routes.set('/about-julian-wortelboer', 'about.html');

  const feedUpdated = new Date(Math.max(...articles.map(article => new Date((article.updatedDate || article.date) + ' 12:00:00 UTC').getTime()))).toUTCString();
  const items = articles.map((article) => {
    const url = `${origin}/insights/${article.slug}`;
    return `<item><title>${escape(article.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><description>${escape(article.description ?? article.intro[0])}</description><pubDate>${new Date(article.date + ' 12:00:00 UTC').toUTCString()}</pubDate><category>${escape(article.category)}</category></item>`;
  }).join('');
  await writeFile('dist/feed.xml', `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Julian Wortelboer Padel Insights</title><link>${origin}/insights</link><description>Practical insights on padel club strategy, operations, coaching, player development and leadership.</description><language>en-us</language><lastBuildDate>${feedUpdated}</lastBuildDate>${items}</channel></rss>`);
  for (const [path, file] of routes) {
    let html = await readFile(`dist/${file}`, 'utf8');
    if (process.env.VERCEL_ENV === 'production' && !/name="robots"[^>]+content="[^"]*noindex/i.test(html)) {
      html = html.replace('</head>', '<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments);};</script><script defer src="/_vercel/insights/script.js"></script></head>');
      await writeFile(`dist/${file}`, html);
    }
    if ((html.match(/<h1[ >]/g) || []).length !== 1) throw Error(`Expected one H1: ${path}`);
    if (!html.includes(`href="${origin}${path}"`)) throw Error(`Missing canonical: ${path}`);
    const requiredMetadata = ['<title>', 'name="description"', 'name="robots"', 'property="og:title"', 'property="og:description"', 'property="og:url"', 'name="twitter:card"'];
    if (!path.startsWith('/padel-club-growth-roadmap')) requiredMetadata.push('property="og:image"');
    for (const required of requiredMetadata) if (!html.includes(required)) throw Error(`Missing ${required}: ${path}`);
    for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(match[1]);
    for (const [, href] of html.matchAll(/href="(\/[^"#]*)/g)) {
      if (href.startsWith('/assets/')) continue;
      const routeHref = href.split('?')[0];
      if (!routes.has(routeHref)) throw Error(`Broken internal link ${href} in ${path}`);
    }
  }
  console.log(`Validated ${routes.size} fully rendered pages, canonical URLs, internal links and JSON-LD.`);
} finally { await server.close(); }
