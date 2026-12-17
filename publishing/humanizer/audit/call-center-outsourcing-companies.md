# Humanizer audit — call-center-outsourcing-companies (revision)

Policy: plain-language-humanizer-2026-12-08. Skill commit: a32f24407364c74c812b43c15926d638bee1e072.

## Revision scope

This pass reviewed the full pre-edit article from commit e182e5e (saved verbatim as `call-center-outsourcing-companies.before.md`, SHA256 a2f6b0a93c54f47e584fa388b173f3728e8ccbbac54db75292a2144526720f1f). The prior pass had already simplified wording, but many body paragraphs were left as single-sentence fragments, which broke the owner's 2–3 sentence paragraph rule and made the prose feel choppy.

## Tells marked in the pre-edit draft

- Single-sentence body paragraphs after almost every point ("That helps you cover late nights...", "Then check the score card...", "Update it when your product or rules change.", "Then ask for two references and call them."). The pattern read like a list of slogan lines rather than connected prose.
- One-line closer: "A short call with two past clients can save you from a bad year." It added drama but no new fact.
- Awkward or vague wording: "A good tie starts before the first call", "Glad staff tend to treat your callers well", "a set rubric", "One channel and one call type beat a big start", and "We read each public site... blocked our checks", which narrated the research method in first person.
- Two FAQ answers split into a short fragment paragraph after an already complete answer.

## Edits made in humanize, audit, and final_fix passes

- Merged or reshaped single-sentence paragraphs into 2–3 sentence paragraphs at natural idea boundaries. Every body paragraph now has 2 or 3 sentences. No list item, caption, label, or CTA copy was padded.
- Replaced "A good tie" with "A good match", "Glad staff" with "Happy staff", "set rubric" with "clear set of rules", and "beat a big start" with "work better than a big start".
- Replaced the first-person method narration with "Each detail comes from the firm's public site on December 17, 2026. Third-party review sites blocked checks that day." The view date and the review-site limitation are unchanged.
- Cut the unsupported one-line closer "A short call with two past clients can save you from a bad year." The references advice remains in the preceding paragraph.
- Kept the primary phrase "call center outsourcing companies", the secondary phrases "outsourcing benefits", "vendor comparison", and "cost analysis", all headings, frontmatter, all link targets, every table cell, the three FAQ questions, and every cited fact, provider detail, price, date, and reference.

## Final verification

- Pre-edit versus final comparison: 15 markdown links identical in order and targets; comparison table byte-for-byte identical; frontmatter identical; all 10 Markdown headings identical in order.
- Final `humanizer_gate.metrics`: prose words 1293; sentences 132; average sentence words 9.80 (limit 12); longest sentence 19 words (limit 25); estimated grade 2.95 (limit 3.9); long sentences 0.
- Full body word count including headings, table, FAQ, and references: 1592 words, inside the 1,500–2,200 target.
- Owner paragraph limit: every body paragraph has 2–3 sentences; no dense paragraphs. Every section was reviewed; unreviewed sections: none.
- No em dash or en dash appears in the article.
