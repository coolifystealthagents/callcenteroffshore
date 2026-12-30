# Blader Humanizer audit: inbound-call-center

Policy: plain-language-humanizer-2026-12-08. Skill commit: a32f24407364c74c812b43c15926d638bee1e072.
Passes run on the whole article: humanize, audit, final_fix.

## Humanize pass (saved as publishing/humanizer/inbound-call-center.before.md)
- Read the full first draft, frontmatter, title, all four outline sections, comparison table, three-question FAQ, and References.
- Kept the plain, short-sentence voice and the exact frontmatter dates and metadata.
- Preserved every heading, the required table fields, the internal service link, the FAQ questions and answers, and both primary-source links.

## Audit pass
- Read every section in order against the pinned CM23 brief.
- Checked body paragraphs for two to three short sentences and checked for em dash punctuation.
- Ran humanizer_gate.metrics on the final Markdown: 1,092 words, 116 sentences, average 9.41 words per sentence, estimated grade 2.13, 0 sentences over 25 words.
- Confirmed the four required H2 sections, comparison table columns (Service Type, Primary Function, Typical Use Case, Key Benefits), three required FAQ prompts, and the internal link to the inbound customer care service are present.

## Final fix pass
- Tightened two lines: "can work well for small shops" became "can work for small shops", and "blow up at ten" became "fill up fast at ten".
- Clarified "Inbound work is hard to plan by the clock" as "Inbound call volume is hard to plan by the clock."
- Changed "US" to "United States" for plain reading.
- Added one short plain-language definition for "first-call fix rate" so the niche term is clear at first use.
- Kept every fact, source URL, internal link target, date, and required element unchanged.

## Rendered-check repair (short_desktop paragraph length)
- Combined the first-call fix rate definition into the same sentence as the inbound metric, so the paragraph has three sentences instead of four. Meaning and facts are unchanged; average sentence length and grade stay within the gate.
