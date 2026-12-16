import type { Metadata } from 'next';
import fs from 'node:fs';
import path from 'node:path';
import { Header, Footer, CTA } from '../../components';

const SLUG = 'call-centers-that-work-from-home';
const TITLE = 'Top Call Centers That Work from Home: What Buyers Should Know';
const DESCRIPTION = 'Learn how to choose reliable call centers that work from home for your outsourcing needs.';
const PUBLISHED = '2026-12-16';
const HERO = '/daily16/callcenteroffshore/call-centers-that-work-from-home.png';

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

type Block = { kind: 'h2' | 'h3' | 'p' | 'ul' | 'ol' | 'table'; text?: string; lines?: string[] };

function parse(md: string): Block[] {
  return md.split(/\n\n+/).filter(Boolean).map((raw) => {
    const block = raw.trim();
    if (block.startsWith('## ')) return { kind: 'h2', text: block.slice(3).trim() };
    if (block.startsWith('### ')) return { kind: 'h3', text: block.slice(4).trim() };
    if (block.startsWith('|')) {
      return { kind: 'table', lines: block.split('\n').map((l) => l.trim()).filter((l) => !/^\|[\s|:-]+\|$/.test(l)) };
    }
    if (block.startsWith('- ')) return { kind: 'ul', lines: block.split('\n').map((l) => l.replace(/^- /, '').trim()) };
    if (/^\d+\.\s/.test(block)) return { kind: 'ol', lines: block.split('\n').map((l) => l.replace(/^\d+\.\s+/, '').trim()) };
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
        if (b.kind === 'ol') return <ol className="cco-cmp-list" key={i}>{b.lines!.map((l, j) => <li key={j}>{inline(l)}</li>)}</ol>;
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
  const midAt = blocks.findIndex((b) => b.kind === 'h2' && b.text === 'Benefits and Risks of Remote Call Centers');
  const endAt = blocks.findIndex((b) => b.kind === 'h2' && b.text === 'Case Studies of Successful Remote Call Center Partnerships');
  const faqAt = blocks.findIndex((b) => b.kind === 'h2' && b.text === 'Frequently Asked Questions');
  const refAt = blocks.findIndex((b) => b.kind === 'h2' && b.text === 'References');
  const before = midAt > 0 ? blocks.slice(0, midAt) : blocks;
  const middle = midAt > 0 ? blocks.slice(midAt, endAt > 0 ? endAt : undefined) : [];
  const after = endAt > 0 ? blocks.slice(endAt, faqAt > endAt ? faqAt : undefined) : [];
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
              <p className="cco-cmp-meta"><time dateTime={PUBLISHED}>Published December 16, 2026</time><span>7 min read</span></p>
            </div>
            <figure className="cco-cmp-hero-art">
              <img src={HERO} alt="Home call center staff member with a headset answering calls at a desk" width={1536} height={1024} />
            </figure>
          </header>
          <div className="cco-cmp-layout">
            <article className="cco-cmp-body">
              <Banner eyebrow="Start with the work" heading="Write down the calls you need covered." body="List your call types, languages, hours, and busy seasons before you talk to a vendor." />
              <Blocks blocks={before} />
              <Banner eyebrow="Check the data" heading="Ask for reports, not just logos." body="Check current audit reports and the scope of each audit before you share caller data." />
              <Blocks blocks={middle} />
              <Blocks blocks={after} />
              <Blocks blocks={faq} />
              <Banner eyebrow="Run a small test" heading="Score a few call types with one rubric." body="Use the first results to check fees, staff, and service quality." />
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
