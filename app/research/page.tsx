import { stockCover } from "../../lib/site-stock.mjs";
import { Header, Footer } from "../components";
import Image from "next/image";
import { researchPosts } from "../fleet-data";
import { site } from "../data";
const formatDate = (date: string) => new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
const fallbackImage = "/images/service-photography/call-quality-monitoring-8117473.jpg";
export const metadata = {
  title: `Research | ${site.brand}`,
  description:
    "Original research and source-backed analysis for planning Philippines-based support.",
  alternates: { canonical: "https://callcenteroffshore.com/research" },
};
export default function Research() {
  return (
    <>
      <Header />
      <main className="research-index-page"><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/customer-support-quality-on-the-job-training-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(6, 19, 31);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/customer-support-quality-on-the-job-training-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">30 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Newsreader, Georgia, serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">U.S. customer service training: 57.1% cite up to 6 months of on-the-job training</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/offshore-call-handling-workload-study-2026\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(6, 19, 31);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/offshore-call-handling-workload-study-2026.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">29 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Cabinet Grotesk', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Offshore call handling: 42.5% of service reps deal with upset people daily</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/how-to-manage-a-call-center-queue-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(6, 19, 31);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/study-heroes/how-to-manage-a-call-center-queue-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Cabinet Grotesk', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">How to manage a call center queue</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/blended-contact-center-job-ad-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(6, 19, 31);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/blended-contact-center-job-ad-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Cabinet Grotesk', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Blended call centers: Does a second channel mean double work?</strong><span>Read the study &rarr;</span></span></a></div>"}}/><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/blended-contact-center\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(19, 36, 72);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/blended-contact-center.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Cabinet Grotesk', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Phone, email and chat in contact center jobs</strong><span>Read the study &rarr;</span></span></a></div>"}} />
        <section className="research-hero">
          <div className="container research-hero-grid">
            <div>
              <p className="eyebrow">Research Library</p>
              <h1>Source-backed research for better staffing decisions</h1>
              <p className="lead">
                Use these reports to examine customer-support controls, evidence
                boundaries, and operating decisions for a Philippines-based
                support team.
              </p>
              <div className="research-meta">
                <span>{researchPosts.length} reports</span>
                <span>Named sources</span>
                <span>Methodology notes</span>
              </div>
            </div>
            <div className="research-hero-photo"><Image src="/images/service-photography/call-quality-monitoring-8117473.jpg" alt="Colleagues reviewing service records and quality evidence together" width={1600} height={900} sizes="(max-width: 850px) 100vw, 43vw" priority /></div>
          </div>
        </section>
        <section className="section research-library-section">
          <div className="container">
            <div className="research-card-grid">
              {researchPosts.map((p) => (
                <a
                  className="research-library-card"
                  href={`/research/${p.slug}`}
                  key={p.slug}
                >
                  <Image className="research-card-image" src={stockCover(p.slug)} alt={`Editorial image for ${p.title}`} width={1600} height={900} sizes="(max-width: 700px) 100vw, 33vw" loading="lazy" />
                  <span className="research-card-badge">Research report</span>
                  <h2>{p.title}</h2>
                  <time dateTime={p.published}>Published {formatDate(p.published)}</time>
                  <p className="research-card-highlight">
                    Research question: {p.title.replace(/^[^:]+:\s*/, "")}
                  </p>
                  <p className="research-card-excerpt">{p.excerpt}</p>
                  <div className="research-card-meta">
                    <span>{site.brand} Research</span>
                    <span>{p.readingMinutes} min read</span>
                    <span>{p.sources.length} named sources</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
        <section className="section research-methodology">
          <div className="container">
            <h2>Methodology and use</h2>
            <p>
              Each report states its question, evidence scope, limitations, and
              conclusion so a buyer can distinguish observed facts from
              interpretation.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
