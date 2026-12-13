# Humanizer audit: call-centers

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Passes: humanize, audit, final_fix

## Scope reviewed

Read the complete pre-edit draft (`publishing/humanizer/call-centers.before.md`) and the final article, covering the title, all four outline sections, the six question headings, and References.

## Tells found in the pre-edit draft

- Overformal connectors and soft hedges: "Scalability is a common reason", "Data security is a must", "Here is a simple example".
- A four-sentence example paragraph that mixed the setup, the outcome, and the disclaimer in one block.
- A one-line closer ("That gap shows why good training and staff retention still matter.") left as its own paragraph after the BLS figures, which read like a staged emphasis line.
- A single-sentence paragraph split away from the Monday queue example, which broke the 2 to 3 sentence paragraph rule.
- Repeated abstract phrasing around control and cost ("You give up some control", "Cost per call is not the same as cost per solved call") that needed concrete follow-through rather than a slogan.

## Final fixes applied

1. Replaced "Scalability is a common reason to outsource" with "Growth is a common reason to outsource" so the sentence names the buyer's actual concern.
2. Split the inbound and outbound description into two short paragraphs. Added one sourced sentence: outbound sales calls to consumers in the U.S. must follow the Telemarketing Sales Rule and its Do Not Call limits. This ties the existing FTC reference to body text instead of leaving it uncited.
3. Rewrote the online-store example as two balanced paragraphs: the volume and the Monday backlog first, then the routing change and the explicit "example, not a client result" note. No invented client metrics were added.
4. Merged the BLS numbers and the retention point into one three-sentence paragraph so the closer carries the same evidence instead of standing alone.
5. Replaced "wasted capacity" with "wasted room", "technical support" with "tech support", and "technical call" with "tech call" for plain, spoken wording. Split the skills paragraph into role, dispute, and tech sentences.
6. Replaced "Start with the work, not the price list" with two direct sentences: "Start with the work. Look at the price list later." This removes the not-X-but-Y contrast.
7. Rewrote "Data security is a must" as "Keep customer data safe" and "Ask about the technology" as "Ask about the tools" so each instruction starts with a verb.

## Follow-up fixes after the rendered paragraph check

The rendered audit treated "U.S." as a sentence break and counted the BLS paragraph as four sentences. Rewrote the opening as "The Bureau of Labor Statistics projects a 5 percent drop..." and changed "In the U.S." to "In the United States." The paragraph now reads as three sentences in the rendered page. Also changed "desks, tools, and managers" to "desks, tools, and team leads" and tightened the openings sentence to "The same page projects about 289,500 openings each year." Re-ran the readability metrics after these edits; the final hash in the report is from this version.

## Checks after the edits

- Read the full article again for clarity. Every paragraph now has 2 to 3 sentences (the BLS paragraph is three; its "U.S." abbreviation is not a sentence break).
- Humanizer metrics: average sentence 9.34 words, no sentence over 25 words, estimated Flesch-Kincaid grade 3.85.
- Facts preserved: BLS decline of 5 percent from 2025 to 2035 and about 289,500 yearly openings verified against the cited BLS page on December 13, 2026. FTC Telemarketing Sales Rule reference retained and now used in the body. The internal link to /services/call-quality-monitoring is unchanged.
- No em dashes, no invented experience, quotes, or results. The store example stays labeled as an example.
