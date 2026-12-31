import { ArrowDownRight, ArrowRight, Check, Menu } from 'lucide-react';
import type { CSSProperties } from 'react';

const projects = [
  { name: 'ICON Padel Club', place: 'Miami, Florida', number: '01', note: 'Chief Padel Officer & Business Development', url: 'https://iconpadelclub.com/' },
  { name: 'Unico Club', place: 'Weston, Florida', number: '02', note: 'Club Consultant & Developer', url: 'https://www.unico.club/' },
  { name: 'Ultra Padel Club', place: 'Miami, Florida', number: '03', note: 'Chief Padel Officer · Club & Program Developer', url: 'https://ultrapadelclub.com/' },
  { name: 'Park Padel', place: 'San Francisco, California', number: '04', note: 'Chief Padel Strategist · Club operations & growth', url: 'https://parkpadel.com/' },
  { name: 'Wynwood Padel Club', place: 'Miami, Florida', number: '05', note: 'Program Director & Academy Developer', url: 'https://www.wynwoodpadelmiami.com/' },
  { name: 'Padel Club Maracaibo', place: 'Maracaibo, Venezuela', number: '06', note: 'Club Consultant & Program Developer', url: 'https://www.padelclubmcbo.com/' },
  { name: 'The Ocean Club', place: 'Key Biscayne, Florida', number: '07', note: 'Director of Racquets, Fitness & Youth', url: 'https://oceanclubkeybiscayne.org/home' },
];

const services = [
  ['01', 'Club strategy & development', 'From market positioning and feasibility to facility planning and launch strategy.'],
  ['02', 'Operations & programming', 'Build the systems, programs and member experience that make a club perform.'],
  ['03', 'Leadership & coach development', 'Recruit, train and develop the people who turn a facility into a community.'],
];

const carouselPhotos = [
  ['/assets/carousel/coaching-wide.webp', 'Julian coaching on a padel court'],
  ['/assets/carousel/julian-pointing.webp', 'Julian Wortelboer with a padel racket'],
  ['/assets/carousel/ball-on-racket.webp', 'A padel ball balanced on Julian’s racket'],
  ['/assets/carousel/action-volley.webp', 'Julian demonstrating a controlled volley'],
  ['/assets/carousel/backhand.webp', 'Julian preparing a two-handed backhand'],
  ['/assets/carousel/forehand.webp', 'Julian moving into a forehand shot'],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a href="#top" className="brand" aria-label="Julian Wortelboer home"><img className="wordmark" src="/assets/julian-wordmark.webp" alt="Julian Wortelboer" /></a>
        <nav aria-label="Primary navigation">
          <a href="#expertise">Expertise</a><a href="#work">Work</a><a href="/padel-coaching-miami">Coaching</a><a href="/padel-coach-certification">Coach Certification</a><a href="/padel-club-growth-roadmap">Club Roadmap</a><a href="https://ai360.julianwortelboer.com/" target="_blank" rel="noopener noreferrer">Padel AI 360</a><a href="#about">About</a><a href="/insights">Insights</a><a href="/newsletter">Newsletter</a>
          <a className="nav-cta" href="#contact">Work with Julian <ArrowDownRight size={16} /></a>
        </nav>
        <a className="mobile-contact" href="#contact" aria-label="Contact Julian"><Menu size={22} /></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Padel strategy · Operations · Leadership</p>
          <h1>Shaping the clubs and coaches that define <em>padel.</em></h1>
          <p className="hero-intro">I help investors, operators and coaches turn ambitious padel concepts into distinctive, profitable clubs and coaching programs—built to perform and succeed from day one.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">Discuss your project <ArrowRight size={18} /></a>
            <a className="text-link" href="/padel-club-investment-guide">Get the free club investment guide <ArrowDownRight size={17} /></a>
          </div>
        </div>
        <div className="hero-visual">
            <video autoPlay muted loop playsInline controls preload="metadata" poster="/assets/julian-hero.webp" aria-label="Julian Wortelboer at Ultra Padel">
              <source src="/assets/ultra-padel-hero.mp4" type="video/mp4" />
            </video>
          <div className="court-line" aria-hidden="true" />
          <div className="hero-note"><strong>25+</strong><span>Years shaping<br />racquet sports</span></div>
        </div>
        <div className="hero-index" aria-hidden="true">01 / 05</div>
      </section>

      <section className="proof" aria-label="Experience highlights">
        <p>Trusted experience across</p>
        <div><strong>Club development</strong><strong>High-performance coaching</strong><strong>Operations</strong><strong>Global media</strong></div>
      </section>

      <section className="section expertise" id="expertise">
        <div className="section-label">How I create value</div>
        <div className="section-heading">
          <h2>Build more than a club.<br /><em>Build an experience players return to.</em></h2>
          <p>Great padel clubs succeed at the intersection of smart strategy, disciplined operations and magnetic community. I help align all three.</p>
        </div>
        <div className="service-grid">
          {services.map(([num, title, body]) => (
            <article key={num}><span>{num}</span><h3>{title}</h3><p>{body}</p><a href="#contact">Learn more <ArrowRight size={17} /></a></article>
          ))}
        </div>
      </section>

      <section className="work" id="work">
        <div className="work-top">
          <div className="section-label light">Selected work</div>
          <h2>A track record built<br />on the court and <em>beyond it.</em></h2>
          <p>From early-stage concepts to category-defining destinations, every engagement starts with a clear commercial vision and ends with an experience players want to return to.</p>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <a href={project.url} target={project.url.startsWith('http') ? '_blank' : undefined} rel={project.url.startsWith('http') ? 'noreferrer' : undefined} className="project" key={project.name}><span>{project.number}</span><div><h3>{project.name}</h3><p>{project.note}</p></div><p>{project.place}</p><ArrowDownRight size={26} /></a>
          ))}
        </div>
      </section>

      <section className="section about" id="about">
        <div className="about-photo">
          <img src="/assets/julian-portrait.webp" loading="lazy" decoding="async" alt="Julian Wortelboer demonstrating padel technique with a player" />
          <div className="photo-tag">Master coach<br />Club operator<br />Global advisor</div>
        </div>
        <div className="about-copy">
          <div className="section-label">Meet Julian</div><h2>Performance, with <em>purpose.</em></h2>
          <p className="lead">Julian Wortelboer is a Miami-based certified Padel Master Coach, Chief Padel Officer & Business Development at ICON Padel Club, padel club consultant, coach educator and author with more than 25 years of racquet-sports leadership.</p>
          <p>His experience connects padel club development, business development, budgeting, programming, member experience, team leadership and coach education. He holds a Master’s Certificate in Racquet Sports Management from the University of Florida and is a former President of the Padel Coaches Association.</p>
          <p>He is the author of <em>Mastering the Art of Coaching Padel</em> and <a href="https://www.amazon.com/dp/0578348446" target="_blank" rel="noopener noreferrer"><em>Good to Great Coaching: The Science and Philosophy Behind an Effective and Successful Coach</em></a>.</p>
          <p><a href="/about-julian-wortelboer">Read more about Julian’s experience and approach →</a></p>
          <blockquote>“Develop the coach. Empower the club. Grow padel.”</blockquote>
          <div className="checks">
            <span><Check size={16} /> Club development & operations</span><span><Check size={16} /> Padel Master Coach</span>
            <span><Check size={16} /> Author & educator</span><span><Check size={16} /> Co-Founder of Padel Smash Academy & Padel Smash TV</span>
          </div>
        </div>
      </section>

      <section className="media" id="media">
        <div className="media-image photo-carousel" aria-label="Julian Wortelboer padel photo gallery">
          {carouselPhotos.map(([src, alt], index) => <img key={src} src={src} alt={alt} loading="lazy" decoding="async" style={{ '--slide': index } as CSSProperties} />)}
          <div className="carousel-count" aria-hidden="true">01 — 06</div>
        </div>
        <div className="media-copy">
          <div className="section-label light">Ideas that move the sport</div><h2>Teaching at <em>global scale.</em></h2>
          <p>Through Padel Smash Academy and Padel Smash TV, books, certification and media, Julian shares the frameworks that help players, coaches and operators raise their game. Certifying padel coaches worldwide is one of the most important parts of this work.</p>
          <div className="media-links"><a href="https://padelsmashgroup.com/" target="_blank" rel="noreferrer">Padel Smash Academy <ArrowDownRight size={19} /></a><a href="https://padelsmashgroup.com/" target="_blank" rel="noreferrer">The Leading Padel Coaching Certification Worldwide — Register <ArrowDownRight size={19} /></a><a href="https://www.amazon.com/MASTERING-ART-COACHING-PADEL-Methodology-ebook/dp/B0H8R4336Q/" target="_blank" rel="noreferrer">Mastering the Art of Coaching Padel <ArrowDownRight size={19} /></a><a href="https://www.youtube.com/@padelsmashtv" target="_blank" rel="noreferrer">Padel Smash TV — #1 Padel Channel Worldwide · 1M+ Subscribers <ArrowDownRight size={19} /></a></div>
        </div>
      </section>

      <section className="section resources" id="resources" aria-labelledby="resources-title">
        <div className="section-label">Frameworks built from experience</div>
        <div className="section-heading">
          <h2 id="resources-title">Tools for better coaches.<br /><em>Systems for stronger clubs.</em></h2>
          <p>Three practical resources shaped by Julian’s experience developing players, coaches and padel operations around the world.</p>
        </div>
        <div className="resource-grid">
          <article className="resource-card resource-card-guide"><a className="resource-cover" href="/padel-club-investment-guide" aria-label="Get the free padel club investment guide"><img src="/assets/resources/padel-investment-guide-cover.webp" alt="The 10 Costliest Mistakes When Opening a Padel Club by Julian Wortelboer" width="850" height="1100" loading="lazy" /></a><div className="resource-copy"><span>Free guide · For investors and future club owners</span><h3>The 10 Costliest Mistakes When Opening a Padel Club.</h3><p>17 pages of practical advice, illustrative financial scenarios, seven decision gates and a 20-question readiness assessment.</p><a className="button button-primary" href="/padel-club-investment-guide">Get the free guide <ArrowRight size={18} /></a></div></article>
          <article className="resource-card resource-card-book">
            <a className="resource-cover" href="https://www.amazon.com/MASTERING-ART-COACHING-PADEL-Methodology-ebook/dp/B0H8R4336Q/" target="_blank" rel="noreferrer" aria-label="Purchase Mastering the Art of Coaching Padel">
              <img src="/assets/resources/mastering-coaching-padel-cover.webp" alt="Mastering the Art of Coaching Padel book by Julian Wortelboer" width="1066" height="1600" loading="lazy" />
            </a>
            <div className="resource-copy"><span>For coaches</span><h3>Take your coaching skills to the next level.</h3><p>Master the Art of Coaching Padel with a global methodology for developing players, empowering coaches and growing the sport.</p><a className="button button-primary" href="https://www.amazon.com/MASTERING-ART-COACHING-PADEL-Methodology-ebook/dp/B0H8R4336Q/" target="_blank" rel="noreferrer">Purchase the book <ArrowRight size={18} /></a></div>
          </article>
          <article className="resource-card resource-card-blueprint">
            <a className="resource-cover" href="/padel-club-growth-roadmap" aria-label="Explore Julian Wortelboer's Padel Club Growth Roadmap">
              <img src="/assets/resources/padel-club-blueprint-cover.webp" alt="The Complete Padel Club Blueprint operating manual for padel club owners" width="1231" height="1600" loading="lazy" />
            </a>
            <div className="resource-copy"><span>For club owners and operators</span><h3>The Complete Padel Club Blueprint.</h3><p>A comprehensive operating manual provided to consulting clients—covering pre-opening, launch, daily operations, programming, and scalable growth.</p><a className="button button-primary" href="/padel-club-growth-roadmap">Start the Growth Roadmap <ArrowRight size={18} /></a></div>
          </article>
        </div>
      </section>

      <section className="section ai-assessment" id="padel-ai-360" aria-labelledby="ai-assessment-title">
        <div className="section-label">Padel AI 360 · For club owners and operators</div>
        <div className="section-heading">
          <h2 id="ai-assessment-title">How ready is<br />your club for <em>AI?</em></h2>
          <div>
            <p>Discover where AI could support your club’s operations and member experience with the Padel AI 360 Quick Scan. Then work with Julian to turn your findings into a practical implementation roadmap.</p>
            <p>Start with the assessment. Follow up with a consulting conversation to identify priorities and plan your next steps.</p>
            <a className="button button-primary" href="https://ai360.julianwortelboer.com/" target="_blank" rel="noopener noreferrer">Assess your club’s AI readiness <ArrowRight size={18} /></a>
            <p className="ai-followup"><a className="text-link" href="/contact">Discuss your results with Julian <ArrowRight size={17} /></a></p>
          </div>
        </div>
      </section>

      <section className="section insights-preview">
        <div className="section-label">Ideas for a stronger padel business</div>
        <div className="section-heading">
          <h2>Insights from the court<br />and <em>beyond it.</em></h2>
          <div><p>Practical guidance for building better clubs, developing better coaches and growing the sport with purpose.</p><a className="text-link" href="/insights">Explore all insights <ArrowRight size={17} /></a></div>
        </div>
        <div className="insight-category-row">
          <a href="/insights#club-strategy"><span>01</span><h3>Club Strategy<br />& Operations</h3><ArrowDownRight size={24} /></a>
          <a href="/insights#coaching"><span>02</span><h3>Coaching & Player<br />Development</h3><ArrowDownRight size={24} /></a>
          <a href="/insights#industry"><span>03</span><h3>Padel Industry<br />& Leadership</h3><ArrowDownRight size={24} /></a>
        </div>
      </section>

      <section className="newsletter-promo section" aria-label="The Padel Playbook newsletter">
        <div className="section-label">A free weekly newsletter</div>
        <div className="section-heading"><h2>The Padel <em>Playbook.</em></h2><div><p>Join me for practical weekly insights into padel coaching, club development, management, and the future of our sport.</p><a className="button button-primary" href="/newsletter">Subscribe free <ArrowRight size={18} /></a><p className="newsletter-platform-link"><a href="https://julianwortelboer.substack.com/" target="_blank" rel="noopener noreferrer">Read The Padel Playbook on Substack <ArrowRight size={16} /></a></p></div></div>
      </section>
      <section className="contact" id="contact">
        <p className="eyebrow"><span /> Miami · Available for select projects worldwide</p>
        <h2>Ready to build a club<br />people talk about?</h2>
        <p>Whether you are validating an idea, preparing to launch or improving an existing operation, let’s discuss where I can create the most value.</p>
        <a className="button button-light" href="/contact">Start a conversation <ArrowRight size={19} /></a>
      </section>

      <footer>
        <div className="brand footer-wordmark"><img className="wordmark" src="/assets/julian-wordmark-transparent.webp" alt="Julian Wortelboer" /></div><p>Padel strategy · Operations · Leadership</p>
        <div><a href="/padel-coaching-miami">Coaching</a><a href="/padel-coach-certification">Coach Certification</a><a href="/padel-club-growth-roadmap">Club Roadmap</a><a href="https://ai360.julianwortelboer.com/" target="_blank" rel="noopener noreferrer">Padel AI 360</a><a href="/insights">Insights</a><a href="/newsletter">Newsletter</a><a href="https://www.linkedin.com/in/julianwortelboer" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://www.instagram.com/julianwortelboer/" target="_blank" rel="noreferrer">Instagram</a><a href="https://x.com/julianw10" target="_blank" rel="noopener noreferrer">X (Twitter)</a><a href="https://www.facebook.com/profile.php?id=61565957474782" target="_blank" rel="noopener noreferrer">Facebook</a><a href="https://julianwortelboer.substack.com/" target="_blank" rel="noopener noreferrer">Substack</a><a href="https://www.youtube.com/@padelsmashtv" target="_blank" rel="noreferrer">YouTube</a><a href="#top">Back to top ↑</a></div>
      </footer>
    </main>
  );
}
