import NewsletterSignup from './NewsletterSignup';

export default function NewsletterPage() {
  return (
    <main className="newsletter-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context':'https://schema.org', '@type':'WebPage',
        name:'The Padel Playbook Newsletter',
        url:'https://www.julianwortelboer.com/newsletter',
        description:'Free weekly padel coaching, player development and padel club management newsletter by Julian Wortelboer',
        inLanguage:'en-US',
        mainEntity:{'@type':'SubscribeAction',name:'Subscribe to The Padel Playbook',target:'https://www.julianwortelboer.com/newsletter'},
        author:{'@type':'Person','@id':'https://www.julianwortelboer.com/#julian-wortelboer',name:'Julian Wortelboer',url:'https://www.julianwortelboer.com/about-julian-wortelboer'},
        isPartOf:{'@id':'https://www.julianwortelboer.com/#website'}
      }) }} />
      <header className="site-header">
        <a href="/" className="brand" aria-label="Julian Wortelboer home"><img className="wordmark" src="/assets/julian-wordmark.webp" alt="Julian Wortelboer" /></a>
        <nav aria-label="Newsletter navigation"><a href="/">Home</a><a href="/insights">Insights</a><a href="/padel-coaching-miami">Coaching</a><a className="nav-cta" href="/contact">Work with Julian</a></nav>
        <a className="mobile-contact" href="/" aria-label="Back to homepage">←</a>
      </header>
      <section className="newsletter-intro">
        <p className="eyebrow"><span /> Weekly insights by Julian Wortelboer</p>
        <h1>The Padel <em>Playbook.</em></h1>
        <p>Ideas from the court and the business of padel, written for club owners, investors, operators, coaches, and players who want to move the sport forward.</p>
      </section>
      <NewsletterSignup />
      <section className="newsletter-bottom">
        <h2>Knowledge grows when we share it.</h2>
        <p>My Insights remain free for everyone. Subscribe to receive a weekly perspective, a practical tip, and a link to the full article—directly from me.</p>
        <a href="/insights">Explore the Insights →</a><p className="newsletter-platform-link"><a href="https://julianwortelboer.substack.com/" target="_blank" rel="noopener noreferrer">Read The Padel Playbook on Substack →</a></p>
      </section>
      <footer>
        <div className="brand footer-wordmark"><img className="wordmark" src="/assets/julian-wordmark-transparent.webp" alt="Julian Wortelboer" /></div><p>Develop the player. Empower the person. Grow the sport.</p>
        <div><a href="/">Home</a><a href="/insights">Insights</a><a href="/contact">Contact</a><a href="https://x.com/julianw10" target="_blank" rel="noopener noreferrer">X (Twitter)</a><a href="https://julianwortelboer.substack.com/" target="_blank" rel="noopener noreferrer">Substack</a></div>
      </footer>
    </main>
  );
}
