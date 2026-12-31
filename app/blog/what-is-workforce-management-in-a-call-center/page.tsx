import type { Metadata } from 'next';
import fs from 'node:fs';
import path from 'node:path';
import { Header, Footer, CTA } from '../../components';

const SLUG = 'what-is-workforce-management-in-a-call-center';
const TITLE = 'What Is Workforce Management in a Call Center? A Comprehensive Guide';
const DESCRIPTION = 'Learn what workforce management in a call center entails and how it optimizes staffing and performance.';
const PUBLISHED = '2026-12-31';
const HERO = '/daily31/callcenteroffshore/what-is-workforce-management-in-a-call-center.png';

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
  const midAt = blocks.findIndex((b) => b.kind === 'h2' && b.text === 'Benefits of Effective Workforce Management');
  const faqAt = blocks.findIndex((b) => b.kind === 'h2' && b.text === 'Frequently asked questions');
  const refAt = blocks.findIndex((b) => b.kind === 'h2' && b.text === 'References');
  const before = midAt > 0 ? blocks.slice(0, midAt) : blocks;
  const main = midAt > 0 ? blocks.slice(midAt, faqAt > midAt ? faqAt : undefined) : [];
  const faq = faqAt > 0 ? blocks.slice(faqAt, refAt > faqAt ? refAt : undefined) : [];
  const refs = refAt > 0 ? blocks.slice(refAt) : [];
  const toc = blocks.filter((b) => b.kind === 'h2' && b.text !== 'References');
  const schema = { '@context': 'https://schema.org', '@type': 'Article', headline: TITLE, description: DESCRIPTION, datePublished: PUBLISHED, dateModified: PUBLISHED, mainEntityOfPage: `https://callcenteroffshore.com/blog/${SLUG}`, image: `https://callcenteroffshore.com${HERO}` };

  return (
    <>
      <Header />
      <main className="cco-cmp-page">
        <div className="cco-cmp-frame">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
          <header className="cco-cmp-hero">
            <div className="cco-cmp-hero-copy">
              <p className="eyebrow">Blog</p>
              <h1>{TITLE}</h1>
              <p className="cco-cmp-lead">{DESCRIPTION}</p>
              <p className="cco-cmp-meta"><time dateTime={PUBLISHED}>Published December 31, 2026</time><span>8 min read</span></p>
            </div>
            <figure className="cco-cmp-hero-art">
              <img src={HERO} alt="Call center agent with a headset reading a staffing plan beside queue data" width={1536} height={1024} />
            </figure>
          </header>
          <div className="cco-cmp-layout">
            <article className="cco-cmp-body">
              <Banner eyebrow="Start with a simple forecast" heading="Match staff to expected calls, hour by hour." body="Use past call data to plan shifts and keep service steady." />
              <Blocks blocks={before} />
              <Banner eyebrow="Plan for real demand" heading="Check wait times and staffing balance each week." body="Small changes to breaks and shifts can cut long waits and idle time." />
              <Blocks blocks={main} />
              <Blocks blocks={faq} />
              <Banner eyebrow="Run a small test" heading="Pair a clear plan with a team that handles your contact types." body="Start with one queue and check results after a few weeks." />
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
                <strong>Need help planning shifts?</strong>
                <p>Share your call types and hours. We will send a simple staffing plan.</p>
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
