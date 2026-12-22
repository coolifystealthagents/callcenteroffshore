import pages from "./pages.json";
import reviewGuidance from "./review-guidance.json";
import type { Metadata } from "next";
type Guide = {title:string;description:string;url:string;html:string;hero:string};
export const guides:Record<string, Guide> = pages;
export function guideMetadata(page:Guide):Metadata {
  return {title:{absolute:page.title+" | "+new URL(page.url).hostname.replace(/^www\./,"")},description:page.description,alternates:{canonical:page.url},openGraph:{title:page.title,description:page.description,url:page.url,images:[new URL(page.hero,page.url).href]}};
}
export function ServiceGuide({page}:{page:Guide}) {
  return <><link rel="stylesheet" href="/service-media/guide17.css?v=5eb60b043406"/><main id="main-content" tabIndex={-1} className="vc-ledger" data-service-guide="" dangerouslySetInnerHTML={{ __html: guideBody(page) }} /></>;
}

// Keep the heading and its breadcrumb together across both hero columns.
function layoutHero(html: string) {
  return html.replace(/<div class="hero-copy">([\s\S]*?<\/h1>)/, '<div class="service-layout-title">$1</div><div class="hero-copy">');
}

const reviewMarker = '<section class="vc-readout vc-wrap"><h2>How quality is checked</h2>';

function guideBody(page: Guide) {
  const body = layoutHero(page.html);
  const guidance: Readonly<Partial<Record<string, string>>> = reviewGuidance;
  const review = guidance[new URL(page.url).pathname];
  if (!review || !body.includes(reviewMarker)) {
    throw new Error(`Service guide is missing its review section: ${page.url}`);
  }
  const copy = review.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  return body.replace(reviewMarker, () => `${reviewMarker}<p data-redo-review="">${copy}</p>`);
}
