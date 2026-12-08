import fs from 'node:fs';
import path from 'node:path';
import type { ReactNode } from 'react';
import { Header, Footer, CTA } from '../../components';

const SLUG = 'best-call-center-outsourcing-companies-in-usa';
const FILE = path.join(process.cwd(), 'content', 'blog', `${SLUG}.md`);

const TOC_SKIP = new Set(['references', 'where the facts came from']);

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'section';
}

function readArticle() {
  const raw = fs.readFileSync(FILE, 'utf8');
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  const data: Record<string, string> = {};
  if (match) {
    for (const line of match[1].split('\n')) {
      const item = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
      if (!item) continue;
      data[item[1]] = item[2].replace(/^"(.*)"$/, '$1');
    }
  }
  return { data, body: match ? raw.slice(match[0].length) : raw };
}

function inline(text: string, keyBase: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g;
  let last = 0;
  let index = 0;
  let found: RegExpExecArray | null;
  while ((found = pattern.exec(text))) {
    if (found.index > last) nodes.push(text.slice(last, found.index));
    const token = found[0];
    if (token.startsWith('**')) {
      nodes.push(<strong key={`${keyBase}-b-${index}`}>{token.slice(2, -2)}</strong>);
    } else {
      const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        const href = link[2];
        const external = /^https?:\/\//.test(href);
        nodes.push(
          <a
            key={`${keyBase}-a-${index}`}
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {link[1]}
          </a>
        );
      } else {
        nodes.push(token);
      }
    }
    last = found.index + token.length;
    index += 1;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function tableFromLines(lines: string[], keyBase: string) {
  const rows = lines
    .filter((line) => !/^\|?\s*:?-{2,}/.test(line))
    .map((line) =>
      line
        .trim()
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split('|')
        .map((cell) => cell.trim())
    );
  const head = rows[0] || [];
  const body = rows.slice(1);
  return (
    <div className="cco-cmp-table-wrap" key={keyBase}>
      <table>
        <thead>
          <tr>
            {head.map((cell, index) => (
              <th key={`${keyBase}-h-${index}`} scope="col">
                {inline(cell, `${keyBase}-h-${index}`)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((row, rowIndex) => (
            <tr key={`${keyBase}-r-${rowIndex}`}>
              {row.map((cell, cellIndex) => (
                <td key={`${keyBase}-c-${rowIndex}-${cellIndex}`} data-label={head[cellIndex] || ''}>
                  {inline(cell, `${keyBase}-c-${rowIndex}-${cellIndex}`)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function renderBody(body: string) {
  const lines = body.split('\n');
  const nodes: ReactNode[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) {
      index += 1;
      continue;
    }
    if (line.startsWith('## ')) {
      const text = line.slice(3).trim();
      nodes.push(
        <h2 key={`h2-${index}`} id={slugify(text)}>
          {text}
        </h2>
      );
      index += 1;
      continue;
    }
    if (line.startsWith('### ')) {
      const text = line.slice(4).trim();
      nodes.push(
        <h3 key={`h3-${index}`} id={slugify(text)}>
          {text}
        </h3>
      );
      index += 1;
      continue;
    }
    if (line.trim().startsWith('|')) {
      const tableLines: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith('|')) {
        tableLines.push(lines[index]);
        index += 1;
      }
      nodes.push(tableFromLines(tableLines, `t-${index}`));
      continue;
    }
    if (line.startsWith('- ')) {
      const items: string[] = [];
      while (index < lines.length && lines[index].startsWith('- ')) {
        items.push(lines[index].slice(2).trim());
        index += 1;
      }
      const checklist = items.every((item) => item.startsWith('[ ] '));
      nodes.push(
        <ul className={checklist ? 'cco-cmp-check' : 'cco-cmp-list'} key={`ul-${index}`}>
          {items.map((item, itemIndex) => (
            <li key={`li-${index}-${itemIndex}`}>
              {checklist ? (
                <>
                  <span className="cco-cmp-checkmark" aria-hidden="true">
                    ✓
                  </span>
                  {inline(item.slice(4), `li-${index}-${itemIndex}`)}
                </>
              ) : (
                inline(item, `li-${index}-${itemIndex}`)
              )}
            </li>
          ))}
        </ul>
      );
      continue;
    }
    const paragraph: string[] = [];
    while (
      index < lines.length &&
      lines[index].trim() &&
      !lines[index].startsWith('## ') &&
      !lines[index].startsWith('### ') &&
      !lines[index].trim().startsWith('|') &&
      !lines[index].startsWith('- ')
    ) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    nodes.push(<p key={`p-${index}`}>{inline(paragraph.join(' '), `p-${index}`)}</p>);
  }
  return nodes;
}

function tocItems(body: string) {
  return body
    .split('\n')
    .filter((line) => line.startsWith('## '))
    .map((line) => line.slice(3).trim())
    .filter((label) => !TOC_SKIP.has(label.toLowerCase()))
    .filter((label) => !/^\d+\.\s/.test(label))
    .map((label) => ({ id: slugify(label), label }));
}

function splitAtSiteSection(body: string) {
  const lines = body.split('\n');
  const index = lines.findIndex((line) => line.startsWith('## 8. '));
  if (index < 0) return [body, ''] as const;
  return [lines.slice(0, index).join('\n'), lines.slice(index).join('\n')] as const;
}

export default function OutsourcingComparisonArticle() {
  const { data, body } = readArticle();
  const title = data.title || '15 Staffing and Support Sites for Offshore Contact Centers';
  const description =
    data.description ||
    'Compare 15 affiliated staffing and support sites, see the tasks each handles, and use a hiring checklist to choose a provider.';
  const image = data.image || '/images/article-stock/best-call-center-outsourcing-companies-in-usa-title.webp';
  const published = data.date || '2026-12-08';
  const canonical = `https://callcenteroffshore.com/blog/${SLUG}`;
  const organization = {
    '@type': 'Organization',
    '@id': 'https://callcenteroffshore.com/#organization',
    name: 'Call Center Offshore',
    url: 'https://callcenteroffshore.com',
  };
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${canonical}#article`,
    headline: title,
    description,
    mainEntityOfPage: canonical,
    image: `https://callcenteroffshore.com${image}`,
    author: organization,
    publisher: organization,
    datePublished: published,
    dateModified: published,
  };
  const toc = tocItems(body);
  const [firstHalf, secondHalf] = splitAtSiteSection(body);

  return (
    <>
      <Header />
      <main id="main-content" className="cco-cmp-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <article className="cco-cmp-frame">
          <header className="cco-cmp-hero">
            <div className="cco-cmp-hero-copy">
              <p className="eyebrow">Call Center Offshore buyer guide</p>
              <h1>{title}</h1>
              <p className="cco-cmp-lead">{description}</p>
              <p className="cco-cmp-meta">
                <span>Published {new Date(`${published}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</span>
                <span>Comparison guide</span>
                <span>15 affiliated sites plus 10 outside firms</span>
              </p>
            </div>
            <figure className="cco-cmp-hero-art">
              <img src={image} alt={title} width="1200" height="630" />
            </figure>
          </header>

          <div className="cco-cmp-layout">
            <div className="cco-cmp-body">
              <aside className="cco-cmp-banner" data-owner-banner="true">
                <div className="cco-cmp-banner-copy">
                  <p className="eyebrow">Start with one queue</p>
                  <h2>Turn one call flow into a staffing brief.</h2>
                  <p>Share the caller type, allowed actions, tools, and review owner before you compare providers.</p>
                </div>
                <a className="cco-cmp-banner-btn" data-banner-cta="true" href="/contact-us">
                  Get a role plan
                </a>
              </aside>

              <div className="cco-cmp-flow">{renderBody(firstHalf)}</div>

              <aside className="cco-cmp-banner" data-owner-banner="true">
                <div className="cco-cmp-banner-copy">
                  <p className="eyebrow">Midpoint planning check</p>
                  <h2>Compare the provider against your queue.</h2>
                  <p>Use the same script, sample calls, access list, and scorecard for every shortlisted firm.</p>
                </div>
                <a className="cco-cmp-banner-btn" data-banner-cta="true" href="/contact-us">
                  Talk through the queue
                </a>
              </aside>

              <div className="cco-cmp-flow">{renderBody(secondHalf)}</div>

              <aside className="cco-cmp-banner" data-owner-banner="true">
                <div className="cco-cmp-banner-copy">
                  <p className="eyebrow">Ready to test one lane?</p>
                  <h2>Give the first queue a clear owner and a short script.</h2>
                  <p>We can map the calls, hours, tools, escalation rules, and first-week review before you commit.</p>
                </div>
                <a className="cco-cmp-banner-btn" data-banner-cta="true" href="/contact-us">
                  Plan my team
                </a>
              </aside>
            </div>

            <aside className="cco-cmp-rail" aria-label="Article tools">
              <div className="cco-cmp-toc">
                <div className="cco-cmp-toc-desktop">
                  <p className="cco-cmp-toc-title">On this page</p>
                  <nav aria-label="Table of contents">
                    <ol>
                      {toc.map((item) => (
                        <li key={item.id}>
                          <a href={`#${item.id}`}>{item.label}</a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                </div>
                <details className="cco-cmp-toc-mobile">
                  <summary>On this page</summary>
                  <nav aria-label="Table of contents">
                    <ol>
                      {toc.map((item) => (
                        <li key={item.id}>
                          <a href={`#${item.id}`}>{item.label}</a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                </details>
              </div>
              <div className="cco-cmp-cta-card">
                <p className="cco-cmp-cta-kicker">Need a call team?</p>
                <strong>Bring the queue, tools, and review owner.</strong>
                <p>We will use that brief to shape a Philippines-based support plan.</p>
                <a className="cco-cmp-cta" href="/contact-us">
                  Start with the work
                </a>
              </div>
            </aside>
          </div>
        </article>
        <CTA />
      </main>
      <Footer />
    </>
  );
}
