import pages from "./pages.json";
import type { Metadata } from "next";
type Guide = {title:string;description:string;url:string;html:string;hero:string};
export const guides:Record<string, Guide> = pages;
export function guideMetadata(page:Guide):Metadata {
  return {title:{absolute:page.title+" | "+new URL(page.url).hostname.replace(/^www\./,"")},description:page.description,alternates:{canonical:page.url},openGraph:{title:page.title,description:page.description,url:page.url,images:[new URL(page.hero,page.url).href]}};
}
export function ServiceGuide({page}:{page:Guide}) {
  return <><link rel="stylesheet" href="/service-media/guide.css"/><main id="main-content" tabIndex={-1} className="service-experience" data-service-guide="" dangerouslySetInnerHTML={{ __html: layoutHero(page.html) }} /></>;
}

// Keep the heading and its breadcrumb together across both hero columns.
function layoutHero(html: string) {
  return html.replace(/<div class="hero-copy">([\s\S]*?<\/h1>)/, '<div class="service-layout-title">$1</div><div class="hero-copy">');
}
