import type { Metadata } from 'next';
import fs from 'node:fs';
import path from 'node:path';
import { Header, Footer, CTA } from '../../components';

const SLUG = 'zoom-contact-center';
const TITLE = 'Leveraging Zoom Contact Center for Modern Call Center Workforce Management';
const DESCRIPTION = 'Explore how Zoom Contact Center enhances workforce management with cloud-based tools and real-time analytics.';
const PUBLISHED = '2026-12-30';
const HERO = '/daily30/callcenteroffshore/zoom-contact-center.png';

const slugify = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'section';

function inline(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).filter(Boolean);
  return parts.map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <a key={i} href={link[2]}>{link[1]}</a>;
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={i}>{bold[1]}</strong>;
    return <span key={i}>{part}</span>;
  });
}

type Block = { kind: 'h2' | 'h3' | 'p' | 'ul' | 'table'; text?: string; lines?: string[] };

function parse(md: string): Block[] {
  return md.split(/\n\n+/).filter(Boolean).map((raw) => {
    const block = raw.trim();
    if (block.startsWith('## ')) return { kind: 'h2', text: block.slice(3).trim() };
    if (block.startsWith('### ')) return { kind: 'h3', text: block.slice(4).trim() };
    if (block.startsWith('|')) {
      return { kind: 'table', lines: block.split('\n').map((l) => l.trim()).filter((l) => !/^\|[\s|:-]+\|$/.test(l)) };
    }
    if (block.startsWith('- ')) return { kind: 'ul', lines: block.split('\n').map((l) => l.replace(/^- /, '').trim()) };
    return { kind: 'p', text: block.replace(/\n/g, ' ') };
  });
}

function Banner({ eyebrow, heading, body }: { eyebrow: string; heading: string; body: string }) {
  return (
    <aside className="cco-cmp-banner" data-article-banner data-owner-banner>
      <div className="cco-cmp-banner-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{heading}</h2>
        <p>{body}</p>
      </div>
      <a className="cco-cmp-banner-btn" data-banner-cta href="https://callcenteroffshore.com/contact-us">Talk to our team</a>
    </aside>
  );
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.kind === 'h2') return <h2 key={i} id={slugify(b.text!)}>{b.text}</h2>;
        if (b.kind === 'h3') return <h3 key={i} id={slugify(b.text!)}>{b.text}</h3>;
        if (b.kind === 'ul') return <ul className="cco-cmp-list" key={i}>{b.lines!.map((l, j) => <li key={j}>{inline(l)}</li>)}</ul>;
        if (b.kind === 'table') {
          const rows = b.lines!.map((l) => l.split('|').map((c) => c.trim()).filter((c) => c !== ''));
          const [head, ...rest] = rows;
          return (
            <div className={`cco-cmp-table-wrap${head.length === 5 ? ' cco-cmp-table-five' : ''}`} key={i}>
              <table>
                <thead><tr>{head.map((c, j) => <th key={j}>{c}</th>)}</tr></thead>
                <tbody>{rest.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k} data-label={head[k] || ''}>{inline(c)}</td>)}</tr>)}</tbody>
              </table>
            </div>
          );
        }
        return <p key={i}>{inline(b.text!)}</p>;
      })}
    </>
  );
}

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://callcenteroffshore.com/blog/${SLUG}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `https://callcenteroffshore.com/blog/${SLUG}`, type: 'article', images: [{ url: `https://callcenteroffshore.com${HERO}`, width: 1536, height: 1024, alt: TITLE }] },
};

export default function Page() {
  const raw = fs.readFileSync(path.join(process.cwd(), 'content/blog', `${SLUG}.md`), 'utf8');
  const body = raw.replace(/^---[\s\S]*?---\s*/, '').replace(/^#[^\n]+\n+/, '');
  const blocks = parse(body);
  const cmpAt = blocks.findIndex((b) => b.kind === 'h2' && b.text === 'Benefits of Cloud-Based Contact Centers');
  const faqAt = blocks.findIndex((b) => b.kind === 'h2' && b.text === 'Frequently Asked Questions');
  const refAt = blocks.findIndex((b) => b.kind === 'h2' && b.text === 'References');
  const before = cmpAt > 0 ? blocks.slice(0, cmpAt) : blocks;
  const bestAt = blocks.findIndex((b) => b.kind === 'h2' && b.text === 'Best Practices for Implementing Zoom Contact Center');
  const middle = cmpAt > 0 ? blocks.slice(cmpAt, bestAt > cmpAt ? bestAt : undefined) : [];
  const after = bestAt > 0 ? blocks.slice(bestAt, faqAt > bestAt ? faqAt : undefined) : [];
  const faq = faqAt > 0 ? blocks.slice(faqAt, refAt > faqAt ? refAt : undefined) : [];
  const refs = refAt > 0 ? blocks.slice(refAt) : [];
  const toc = blocks.filter((b) => b.kind === 'h2' && b.text !== 'References');
  const schema = { '@context': 'https://schema.org', '@type': 'Article', headline: TITLE, description: DESCRIPTION, datePublished: PUBLISHED, dateModified: PUBLISHED, mainEntityOfPage: `https://callcenteroffshore.com/blog/${SLUG}`, image: `https://callcenteroffshore.com${HERO}` };

  return (
    <>
      <Header />
      <main className="cco-cmp-page">
        <style>{`
          .cco-cmp-table-wrap.cco-cmp-table-five th:nth-child(1), .cco-cmp-table-wrap.cco-cmp-table-five td:nth-child(1){width:16%}
          .cco-cmp-table-wrap.cco-cmp-table-five th:nth-child(2), .cco-cmp-table-wrap.cco-cmp-table-five td:nth-child(2){width:18%}
          .cco-cmp-table-wrap.cco-cmp-table-five th:nth-child(3), .cco-cmp-table-wrap.cco-cmp-table-five td:nth-child(3){width:20%}
          .cco-cmp-table-wrap.cco-cmp-table-five th:nth-child(4), .cco-cmp-table-wrap.cco-cmp-table-five td:nth-child(4){width:24%}
          .cco-cmp-table-wrap.cco-cmp-table-five th:nth-child(5), .cco-cmp-table-wrap.cco-cmp-table-five td:nth-child(5){width:22%}
          @media (max-width:720px){
            .cco-cmp-table-wrap.cco-cmp-table-five th:nth-child(n), .cco-cmp-table-wrap.cco-cmp-table-five td:nth-child(n){width:100%}
          }
        `}</style>
        <div className="cco-cmp-frame">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
          <header className="cco-cmp-hero">
            <div className="cco-cmp-hero-copy">
              <p className="eyebrow">Blog</p>
              <h1>{TITLE}</h1>
              <p className="cco-cmp-lead">{DESCRIPTION}</p>
              <p className="cco-cmp-meta"><time dateTime={PUBLISHED}>Published December 30, 2026</time><span>8 min read</span></p>
            </div>
            <figure className="cco-cmp-hero-art">
              <img src={HERO} alt="Contact center agent with a headset working beside live queue data" width={1536} height={1024} />
            </figure>
          </header>
          <div className="cco-cmp-layout">
            <article className="cco-cmp-body">
              <Banner eyebrow="Start with one queue" heading="Pick one contact type and one month of past contacts." body="Check dates, hours, and time zones before you build your demand plan." />
              <Blocks blocks={before} />
              <Banner eyebrow="Match staff to real demand" heading="Test shift moves before you change a break or schedule." body="Watch wait times and alerts through the day, then adjust the plan." />
              <Blocks blocks={middle} />
              <Blocks blocks={after} />
              <Blocks blocks={faq} />
              <Banner eyebrow="Run a small test" heading="Pair Zoom tools with a team that runs your contact types." body="Start with one channel and check results after two weeks." />
              <Blocks blocks={refs} />
            </article>
            <aside className="cco-cmp-rail" aria-label="Article sidebar">
              <div className="cco-cmp-toc">
                <div className="cco-cmp-toc-desktop">
                  <p className="cco-cmp-toc-title">On this page</p>
                  <nav aria-label="On this page">
                    <ol>{toc.map((b) => <li key={b.text}><a href={`#${slugify(b.text!)}`}>{b.text}</a></li>)}</ol>
                  </nav>
                </div>
                <details className="cco-cmp-toc-mobile">
                  <summary>On this page</summary>
                  <nav aria-label="On this page">
                    <ol>{toc.map((b) => <li key={b.text}><a href={`#${slugify(b.text!)}`}>{b.text}</a></li>)}</ol>
                  </nav>
                </details>
              </div>
              <div className="cco-cmp-cta-card">
                <strong>Need help comparing options?</strong>
                <p>Share your call types and hours. We will send a simple comparison plan.</p>
                <a className="cco-cmp-cta" href="https://callcenteroffshore.com/contact-us">Talk to our team</a>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <CTA />
      <Footer />
    </>
  );
}
