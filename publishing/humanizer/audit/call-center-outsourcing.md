# Humanizer audit: call-center-outsourcing

Policy: plain-language-humanizer-2026-12-08. Skill commit: a32f24407364c74c812b43c15926d638bee1e072.

## Input
The pre-edit article is `publishing/humanizer/call-center-outsourcing.before.md`, saved byte-for-byte from `content/blog/call-center-outsourcing.md` at commit 4a4f9ae. I read the whole article, all 18 Markdown headings, before changing a word.

## Reviewer finding carried into this revision
The rendered owner audit rejected the three body CTA links: `all_ctas_are_buttons` was false because `.owner-article-body a` set `text-decoration: underline` on the banner links. The banner rule in `app/globals.css` is now scoped to `.owner-article-body a.owner-sheet-banner-button`, so the same links compute as filled buttons while inline prose links stay underlined text. No CTA wording, destination or banner count changed.

## Passes
1. humanize: read every section for staged openers, repeated shapes, one-line closers and negative framing. Removed the "Here is a small example" run-up, varied the three challenge openings, cut the redundant closing paragraph after "Next step", and replaced "No one claims the service is perfect" with a direct statement.
2. audit: checked the rewrite against the sheet brief and the pre-edit text. Confirmed the definition, benefit table, vendor steps, scorecard, cost guidance, hypothetical example, contract rules, internal service link, five FAQs and two reference URLs all survived.
3. final_fix: re-read the full file aloud, checked for em dashes and leftover marketing phrasing, and re-ran the plain-language metrics after the edits.

## Specific edits
- Changed "want a clear path" to "want a clear plan" and "It uses plain words and shows" to "You will see", removing the description of the document instead of its subject.
- Deleted "Here is a small example" and let the shop example follow the setup directly.
- Replaced "Write the answers in one sheet, then compare vendors..." with "Put the answers in one sheet and compare vendors..." and shortened the proposal warning to one sentence.
- Rewrote "A weak handoff is the first problem", "A slow answer comes next" and "A bad fit can sink the deal" so the challenge section does not read as a numbered template.
- Changed "This example is not a real client case" to "This example is made up", keeping the hypothetical label in simpler words.
- Replaced "No one claims the service is perfect" with "The service is not perfect" to drop the empty negative frame.
- Removed the final summary paragraph that repeated the "Next step" advice. The section now ends on the concrete pilot and internal service link.

## Fact check
No new facts, numbers, quotes, clients or results were added. The example stays labeled as made up. No source date or credit block was added. No link target, reference URL, table cell or FAQ answer changed.

## Measured result
The final file is 1,635 prose words. The gate reports average sentence length 9.45 words, 0 sentences over 25 words, and estimated Flesch-Kincaid grade 3.20. Plain-language review: complete. Facts preserved: yes.
