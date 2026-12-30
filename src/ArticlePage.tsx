import { ArrowLeft, ArrowRight } from 'lucide-react';
import { articleBySlug, articles, type Article } from './articleData';

const bookUrl = 'https://www.amazon.com/dp/B0H8R4336Q';
const bookTitle = 'Mastering the Art of Coaching Padel';
const coachingCertificationUrl = 'https://padelsmashgroup.com/';

function BookLinkedText({ text }: { text: string }) {
  const parts = text.split(bookTitle);
  return <>{parts.map((part, index) => <span key={`${part}-${index}`}>{part}{index < parts.length - 1 && <a className="inline-book-link" href={bookUrl} target="_blank" rel="noreferrer">{bookTitle}</a>}</span>)}</>;
}

function ArticleText({ text }: { text: string }) {
  return <>{text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('*') && part.endsWith('*')) return <em key={index}>{part.slice(1, -1)}</em>;
    return <BookLinkedText key={index} text={part} />;
  })}</>;
}

function SectionText({ section, formatted }: { section: Article['sections'][number]; formatted?: boolean }) {
  const renderParagraph = (paragraph: string) => <p key={paragraph}>{formatted ? <ArticleText text={paragraph} /> : paragraph}</p>;
  const list = section.list;
  if (!list) return <>{section.paragraphs.map(renderParagraph)}</>;

  const List = list.ordered ? 'ol' : 'ul';
  return <>
    {section.paragraphs.slice(0, list.after).map(renderParagraph)}
    <List>{list.items.map((item) => <li key={item}>{formatted ? <ArticleText text={item} /> : item}</li>)}</List>
    {section.paragraphs.slice(list.after).map(renderParagraph)}
  </>;
}

export default function ArticlePage({ pathname = typeof window === 'undefined' ? '' : window.location.pathname }: { pathname?: string } = {}) {
  const slug = pathname.split('/').filter(Boolean).pop() || '';
  const article = articleBySlug[slug];

  if (!article) return <main className="article-not-found"><h1>Insight not found.</h1><a href="/insights">Return to Insights</a></main>;

  const tacticalSeries = [
    'tactical-pillar-of-padel-development',
    'padel-court-zones-and-net-rule',
    'padel-shot-selection',
    'padel-placement-and-targeting',
    'padel-point-construction-patterns',
    'padel-partnership-play',
    'padel-momentum-and-pressure',
    'reading-padel-opponents',
  ];
  const tacticalIndex = tacticalSeries.indexOf(article.slug);
  const tacticalRelated = tacticalIndex >= 0
    ? [tacticalSeries[tacticalIndex - 1], tacticalSeries[tacticalIndex + 1]].filter(Boolean).map((itemSlug) => articleBySlug[itemSlug])
    : [];
  const technicalSeries = [
    'technical-pillar-of-padel-development',
    'padel-technical-foundations-grip-preparation-contact',
    'sixteen-padel-groundstrokes',
    'four-padel-volleys-net-game',
    'ten-padel-overhead-shots',
    'six-types-of-padel-lobs',
    'eight-padel-serve-return-variations',
    'eight-padel-specialty-shots',
    'padel-spin-touch-feel-power-control',
  ];
  const technicalIndex = technicalSeries.indexOf(article.slug);
  const technicalRelated = technicalIndex >= 0
    ? [technicalSeries[technicalIndex - 1], technicalSeries[technicalIndex + 1]].filter(Boolean).map((itemSlug) => articleBySlug[itemSlug])
    : [];
  const authoritySeries = [
    'three-pillars-60-minute-padel-lesson',
    'explain-observe-diagnose-correct-padel-coaching-system',
    'twenty-quality-repetitions-padel-practice',
    'padel-coach-certification-checklist',
    'three-pillars-psa-52-shots-system',
    'club-director-evaluate-padel-coach-three-pillars',
  ];
  const authorityIndex = authoritySeries.indexOf(article.slug);
  const authorityRelated = authorityIndex >= 0
    ? [authoritySeries[authorityIndex - 1], authoritySeries[authorityIndex + 1]].filter(Boolean).map((itemSlug) => articleBySlug[itemSlug])
    : [];
  const seriesRelated = tacticalRelated.length > 0 ? tacticalRelated : technicalRelated.length > 0 ? technicalRelated : authorityRelated;
  const related = article.related
    ? article.related.map((slug) => articleBySlug[slug])
    : seriesRelated.length > 0
    ? seriesRelated
    : articles.filter((item) => item.slug !== article.slug && item.category === article.category).slice(0, 2);
  const categoryAnchor = article.category === 'Club Strategy & Operations' ? 'club-strategy' : article.category === 'Coaching & Player Development' ? 'coaching' : 'industry';
  const promoteBlueprint = article.category === 'Club Strategy & Operations';
  const articleUrl = `https://www.julianwortelboer.com/insights/${article.slug}`;
  const published = new Date(article.date + ' 12:00:00 UTC').toISOString().slice(0, 10);
  const wordCount = [...article.intro, ...article.sections.flatMap((section) => [...section.paragraphs, ...(section.bullets || []), ...(section.list?.items || [])])]
    .join(' ').trim().split(/\s+/).length;
  const isCoachingArticle = article.category === 'Coaching & Player Development';
  const isCoachHiringArticle = article.slug === 'how-to-hire-a-padel-coach';
  const semanticTopics = article.keywords ?? (isCoachHiringArticle
    ? ['how to hire a padel coach', 'padel coach hiring scorecard', 'padel coach evaluation', 'on-court coaching audition', '52 Shots of Padel', 'padel coach certification', 'Padel Smash Group', 'Julian Wortelboer']
    : isCoachingArticle
      ? ['padel coaching', 'padel player development', 'physical development', 'tactical development', 'padel technique', 'coach education', 'Julian Wortelboer']
      : ['padel club operations', 'customer service', 'member experience', 'padel business', 'Julian Wortelboer']);
  const aboutTopics = article.slug === 'why-americas-padel-boom-is-just-beginning' ? [{ '@type': 'Thing', name: 'Padel growth in the United States' }, { '@type': 'Thing', name: 'History of padel' }, { '@type': 'Thing', name: 'Padel coach education' }] : isCoachHiringArticle
    ? [
        { '@type': 'Thing', name: 'Padel coach hiring' },
        { '@type': 'Thing', name: 'Coach evaluation' },
        { '@type': 'Thing', name: 'Padel club operations' },
      ]
    : isCoachingArticle
      ? [
          { '@type': 'Thing', name: 'Padel coaching' },
          { '@type': 'Thing', name: 'Player development' },
          { '@type': 'Thing', name: 'Coach education' },
        ]
      : [
        { '@type': 'Thing', name: 'Padel club operations' },
        { '@type': 'Thing', name: 'Customer service' },
        { '@type': 'Thing', name: 'Member experience' },
      ];
  const sectionImages = article.sections.flatMap(({ visual }) => visual ? [new URL(visual.src, articleUrl).href] : []);
  const articleImages = [...(article.image ? [new URL(article.image, articleUrl).href] : []), ...sectionImages];
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${articleUrl}#article`,
    headline: article.title,
    description: article.description ?? article.intro[0],
    articleSection: article.category,
    keywords: [article.category, ...semanticTopics],
    about: aboutTopics,
    wordCount,
    datePublished: published,
    dateModified: article.updatedDate ? new Date(article.updatedDate + ' 12:00:00 UTC').toISOString().slice(0, 10) : published,
    inLanguage: 'en-US',
    image: articleImages.length > 0 ? articleImages : `https://www.julianwortelboer.com${article.slug === 'padel-coach-certification-checklist' ? '/assets/scorecards/padel-coach-certification-checklist.png' : article.image || '/assets/julian-hero.webp'}`,
    mainEntityOfPage: articleUrl,
    isPartOf: { '@id': 'https://www.julianwortelboer.com/insights#collection' },
    author: article.author
      ? article.author.split(' & ').map((name) => ({ '@type': 'Person', name, ...(name === 'Julian Wortelboer' ? { '@id': 'https://www.julianwortelboer.com/#julian-wortelboer', url: 'https://www.julianwortelboer.com/about-julian-wortelboer', sameAs: ['https://www.linkedin.com/in/julianwortelboer/', 'https://www.instagram.com/julianwortelboer/', 'https://x.com/julianw10', 'https://substack.com/@julianwortelboer', 'https://www.facebook.com/profile.php?id=61565957474782'] } : {}) }))
      : { '@type': 'Person', name: 'Julian Wortelboer', ...{ '@id': 'https://www.julianwortelboer.com/#julian-wortelboer', url: 'https://www.julianwortelboer.com/about-julian-wortelboer', sameAs: ['https://www.linkedin.com/in/julianwortelboer/', 'https://www.instagram.com/julianwortelboer/', 'https://x.com/julianw10', 'https://substack.com/@julianwortelboer', 'https://www.facebook.com/profile.php?id=61565957474782'] } },
    publisher: { '@type': 'Person', name: 'Julian Wortelboer', url: 'https://www.julianwortelboer.com/', image: 'https://www.julianwortelboer.com/assets/julian-portrait.webp' },
  };

  const articleVisual = (article.image && <figure className="article-visual"><img src={article.image} alt={article.imageAlt || article.title} width={article.imageDimensions?.width ?? 746} height={article.imageDimensions?.height ?? 1164} loading="eager" />{article.imageCaption && <figcaption>{article.imageSourceUrl ? <a href={article.imageSourceUrl}>{article.imageCaption}</a> : article.imageCaption}</figcaption>}</figure>);

  return (
    <main className="article-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <header className="site-header">
        <a href="/" className="brand" aria-label="Julian Wortelboer home"><img className="wordmark" src="/assets/julian-wordmark.webp" alt="Julian Wortelboer" /></a>
        <nav aria-label="Article navigation"><a href="/insights"><ArrowLeft size={16} /> All insights</a><a className="nav-cta" href="/contact">Work with Julian <ArrowRight size={16} /></a></nav>
        <a className="mobile-contact contact-back" href="/insights" aria-label="Back to Insights"><ArrowLeft size={22} /></a>
      </header>

      <article>
        <header className="article-header">
          <a className="article-category" href={`/insights#${categoryAnchor}`}>{article.category}</a>
          <h1>{article.title}</h1>
          <div className="article-meta"><span>By {article.author || 'Julian Wortelboer'} · <a href="/about-julian-wortelboer">About Julian</a></span><time dateTime={published}>{article.date}</time><span>{article.readTime}</span></div>
        </header>

        <div className="article-layout">
          <aside><p>Insights from</p><a className="aside-book-link" href={bookUrl} target="_blank" rel="noreferrer"><strong>Mastering the Art<br />of Coaching Padel</strong><ArrowRight size={16} /></a><p className="author-experience">Julian draws on more than 25 years of experience running padel and racquet clubs. He also developed the Padel Club Blueprint, a practical manual for operational success.</p></aside>
          <div className="article-body">
            {article.imagePlacement === "beforeIntro" && articleVisual}
            <div className="article-intro">{article.intro.map((paragraph) => <p key={paragraph}>{article.formatted ? <ArticleText text={paragraph} /> : <BookLinkedText text={paragraph} />}</p>)}</div>
            {article.imagePlacement !== "beforeIntro" && articleVisual}
            {article.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.visual && <figure className="article-section-visual"><img src={section.visual.src} alt={section.visual.alt} width={section.visual.width ?? 1440} height={section.visual.height ?? 810} loading="lazy" /><figcaption>{section.visual.sourceUrl ? <a href={section.visual.sourceUrl}>{section.visual.caption}</a> : section.visual.caption}</figcaption></figure>}<SectionText section={section} formatted={article.formatted} />{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}{article.slug === 'how-to-hire-a-padel-coach' && section.heading === 'The 100-point padel coach hiring scorecard' && <figure className="article-scorecard"><a href="/assets/scorecards/padel-coach-hiring-scorecard.png" target="_blank" rel="noreferrer"><img src="/assets/scorecards/padel-coach-hiring-scorecard.png" alt="100-point padel coach hiring scorecard with five evaluation categories and observable evidence standards" width="1600" height="2000" loading="lazy" /></a><figcaption>Open the full-resolution scorecard to print or use during a live coaching audition.</figcaption></figure>}{article.slug === 'padel-coach-certification-checklist' && section.heading === '6. Practical and written assessment' && <figure className="article-scorecard"><a href="/assets/scorecards/padel-coach-certification-checklist.png" target="_blank" rel="noreferrer"><img src="/assets/scorecards/padel-coach-certification-checklist.png" alt="Printable Padel Coach Certification Checklist with six evaluation categories, evidence notes, one-to-five scoring and certification recommendation" width="1700" height="2200" loading="lazy" /></a><figcaption>Open the full-resolution checklist to print or use during a padel coach certification assessment.</figcaption></figure>}</section>)}
            {article.slug === 'why-americas-padel-boom-is-just-beginning' && <section><h2>Connect and Learn More</h2><p><a href="https://www.julianwortelboer.com/">JulianWortelboer.com</a> · <a href="https://www.youtube.com/@padelsmashtv" target="_blank" rel="noreferrer">Padel Smash TV on YouTube</a> · <a href="https://www.instagram.com/padelsmashacademy/" target="_blank" rel="noreferrer">Instagram</a> · <a href="https://padelsmashgroup.com/" target="_blank" rel="noreferrer">Padel Smash Academy Certification</a></p></section>}
            {article.slug === 'the-20-minute-rule-padel-club' && (
              <section className="article-consultation-cta" aria-label="Padel club development consultation">
                <p className="article-consultation-eyebrow">For Padel Club Owners and Developers</p>
                <h2>Before You Build, Let’s Talk.</h2>
                <p>I've spent more than 25 years developing, managing, and advising racquet sports facilities. If you're planning a new padel club, expanding an existing facility, or evaluating a location, I'd be happy to share my experience and help you ask the right questions before making a major investment.</p>
                <a className="button button-light" href="https://wa.me/13054311700" target="_blank" rel="noopener noreferrer">Let’s Talk About Your Club <ArrowRight size={18} /></a>
              </section>
            )}
            {article.slug === 'adults-built-padel-kids-will-build-its-future' && <section aria-label="Further reading"><h2>Official resources</h2><p><a href="https://padelusa.org/collegiate-padel/">USA Padel — Collegiate Padel</a> · <a href="https://joinacpl.com/">American College Padel League</a> · <a href="https://collegepadelleague.com/">College Padel League</a> · <a href="https://padel2026.fisu.net/">FISU World University Padel Championship</a> · <a href="https://nirsa.net/">NIRSA</a> · <a href="https://www.uni-usa.org/">UniUSA</a></p><a href="/newsletter">Subscribe to my newsletter <ArrowRight size={16} /></a></section>}
            {article.slug === 'be-someone-elses-stroke-of-luck' ? <p className="article-source"><em>This article was inspired by Santiago Bilinkis and his reflection on luck, merit, and opportunity, <a href="https://youtu.be/5KVeOu-JABg" target="_blank" rel="noreferrer">Por qué a algunos todo les sale bien</a>, and by my own experiences throughout my professional journey.</em></p> : article.source && <p className="article-source"><em><BookLinkedText text={article.source} /></em></p>}
            {article.slug === 'how-to-hire-a-padel-coach'
              ? <a className="text-link article-academy-link" href="https://padelsmashgroup.com/" target="_blank" rel="noreferrer">Visit Padel Smash Group <ArrowRight size={17} /></a>
              : (article.category === 'Coaching & Player Development' || article.academyUrl) && <a className="text-link article-academy-link" href={article.academyUrl || coachingCertificationUrl} target="_blank" rel="noreferrer">Explore Padel Coach Certification <ArrowRight size={17} /></a>}
            <div className="article-social-links" aria-label="Follow Julian Wortelboer">
              <span>Follow Julian</span>
              <a href="https://www.instagram.com/julianwortelboer/" target="_blank" rel="noreferrer">Instagram <ArrowRight size={15} /></a>
              <a href="https://x.com/julianw10" target="_blank" rel="noopener noreferrer">X (Twitter) <ArrowRight size={15} /></a>
              <a href="https://julianwortelboer.substack.com/" target="_blank" rel="noopener noreferrer">Substack <ArrowRight size={15} /></a>
              <a href="https://www.youtube.com/@padelsmashtv" target="_blank" rel="noreferrer">YouTube <ArrowRight size={15} /></a>
            </div>
            {promoteBlueprint ? (
              <div className="article-resource-cta">
                <a className="article-resource-cover" href="/contact"><img src="/assets/resources/padel-club-blueprint-cover.webp" alt="The Complete Padel Club Blueprint operating manual for padel club owners" width="1231" height="1600" loading="lazy" /></a>
                <div><p className="article-resource-label">For club owners and operators</p><h2>The Complete Padel Club Blueprint</h2><p className="article-resource-description">A comprehensive operating manual provided to consulting clients—covering pre-opening, launch, daily operations, programming, and scalable growth.</p><a className="button button-light" href="/contact">Work with PSA and Julian <ArrowRight size={18} /></a></div>
              </div>
            ) : (
              <div className="article-resource-cta">
                <a className="article-resource-cover" href={bookUrl} target="_blank" rel="noreferrer"><img src="/assets/resources/mastering-coaching-padel-cover.webp" alt="Mastering the Art of Coaching Padel book by Julian Wortelboer" width="1066" height="1600" loading="lazy" /></a>
                <div><p className="article-resource-label">Take your coaching skills to the next level</p><h2>Mastering the Art of Coaching Padel</h2><p className="article-resource-description">Beyond teaching shots. Develop players, educate coaches and raise the professional standard with Julian Wortelboer's structured coaching methodology. Learn to diagnose before correcting, connect technique with tactics, and create purposeful training sessions.</p><a className="button button-light" href={bookUrl} target="_blank" rel="noreferrer">Get your copy on Amazon <ArrowRight size={18} /></a></div>
              </div>
            )}
          </div>
        </div>
      </article>

      <section className="article-newsletter-invite" aria-label="The Padel Playbook weekly newsletter">
        <p className="section-label">Free weekly newsletter</p>
        <h2>Get more practical padel insights in your inbox.</h2>
        <p>Join The Padel Playbook for coaching ideas, club management, industry perspectives, and lessons from my experience.</p>
        <a className="button button-primary" href="/newsletter">Subscribe to The Padel Playbook <ArrowRight size={18} /></a>
      </section>
      {related.length > 0 && <section className="related-insights"><div className="section-label">Continue reading</div>{related.map((item) => <a href={`/insights/${item.slug}`} key={item.slug}><span>{item.title}</span><ArrowRight size={20} /></a>)}</section>}

      <footer>
        <div className="brand footer-wordmark"><img className="wordmark" src="/assets/julian-wordmark-transparent.webp" alt="Julian Wortelboer" /></div><p>Padel strategy · Operations · Leadership</p>
        <div><a href="/padel-coach-certification">Coach Certification</a><a href="/padel-club-growth-roadmap">Club Roadmap</a><a href="https://ai360.julianwortelboer.com/" target="_blank" rel="noopener noreferrer">Padel AI 360</a><a href="/insights">Insights</a><a href="/newsletter">Newsletter</a><a href="https://www.linkedin.com/in/julianwortelboer" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://www.instagram.com/julianwortelboer/" target="_blank" rel="noreferrer">Instagram</a><a href="https://x.com/julianw10" target="_blank" rel="noopener noreferrer">X (Twitter)</a><a href="https://www.facebook.com/profile.php?id=61565957474782" target="_blank" rel="noopener noreferrer">Facebook</a><a href="https://julianwortelboer.substack.com/" target="_blank" rel="noopener noreferrer">Substack</a><a href="https://www.youtube.com/@padelsmashtv" target="_blank" rel="noreferrer">YouTube</a></div>
      </footer>
    </main>
  );
}
