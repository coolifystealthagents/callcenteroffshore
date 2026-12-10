export type September18BlogPost = {
  slug: string; title: string; excerpt: string; minutes: number; focus: string;
  question: string; published: '2026-09-18'; modified: '2026-09-18'; body: readonly string[];
};

type Topic = {
  slug:string; title:string; excerpt:string; focus:string; question:string;
  situation:string; record:string; boundary:string; example:string; measure:string;
  owner:string; source:string; service:string;
};

const topics: readonly Topic[] = [
  ];

function article(t: Topic): readonly string[] {
  return [
    `${t.question} Start with the operating decision, not a generic checklist. The trigger here is ${t.situation}. Write down what the frontline role may do, what must stop, and who can authorize an exception. That turns ${t.focus} into a queue rule that can survive a busy shift. It also gives a buyer something concrete to test during a pilot instead of accepting a broad assurance.`,
    `Define the record before training begins. At minimum, preserve ${t.record}. Put those fields in the system where the interaction is finished, not in a separate spreadsheet that the next shift may never see. Use plain labels and one worked example for each uncommon outcome. A field is useful only when the next owner can read it, understand the current state, and take the promised action without asking the customer to repeat material facts.`,
    `Keep the authority boundary visible: ${t.boundary}. Agents need a safe sentence for that boundary and a route that is available during every covered interval. “Ask a supervisor” is incomplete when no supervisor is named, the approval channel is unclear, or the customer receives no update time. The handoff should state what has been verified, what remains uncertain, what action is requested, and when the receiver accepted ownership.`,
    `Consider a realistic case. ${t.example} Walk through the ordinary path, an ambiguous path, and a high-risk exception. Include a failed tool, an unavailable owner, and a customer who changes the request. These variants show whether the written rule actually supports judgment. They also reveal hidden dependencies in access, schedules, scripts, and reporting before those dependencies become customer-facing failures.`,
    `For a Philippines-based offshore team, align the workflow across the customer’s time zone, the delivery team’s shift, and the client owner’s availability. State which decisions can wait for the next business day and which require immediate coverage. If the receiving owner is offline, use an approved holding response and an aging queue. Do not turn a time-zone difference into permission for an agent to make a decision outside the agreed role.`,
    `Training should use source records and observable actions. Give agents a short policy, representative examples, and practice cases with missing or conflicting facts. Ask them to explain why they selected an action, not merely which button they clicked. Supervisors should calibrate on the same cases and record disagreements. When experienced reviewers choose different outcomes, repair the definition or decision aid before treating the variation as an individual performance problem.`,
    `Quality review must sample the work that carries risk. Include normal contacts, transfers, long interactions, after-hours work, customer complaints, and cases where the safe answer was to stop. Reviewers should connect every finding to a timestamp, field, or system event and distinguish observed facts from interpretation. A polished call can still produce an unsafe record, while a difficult conversation can be handled correctly and deserve a pass.`,
    `Track ${t.measure}. Read the measures together rather than optimizing one number in isolation. Faster handling may hide repeat contacts, and fewer escalations may mean agents are acting beyond authority. Compare the same defined population before and after a change, retain the denominator, and inspect contrary cases. Small counts should be described as small counts rather than converted into a confident trend.`,
    `Ownership belongs with ${t.owner}. That owner should review recurring exceptions, approve changes, and set the next check date. Providers can propose fixes, but client-side decisions about customer promises, access, regulated work, pricing, refunds, or policy exceptions must remain with an authorized client representative. Record both the person who proposed the change and the person who accepted the resulting risk.`,
    `Use authoritative material carefully. ${t.source} A source can define a control area or planning method, but it cannot prove that one provider follows it. Ask for local evidence: configuration screenshots where appropriate, sampled records, training completion, access logs, exercise results, and accepted handoffs. Recheck time-sensitive requirements at the source before changing policy, and avoid turning general guidance into unsupported legal advice.`,
    `Launch the change narrowly. Choose one queue, one coverage window, a fixed start date, and a pre-set review sample. Keep a rollback option when the new path could strand customer work. During the first week, hold a short daily exception review: what happened, which rule applied, what evidence was missing, who owns the correction, and whether the customer needs an update. Expand only after the routine works across shifts and exceptions.`,
    `A buyer can use this approach during provider selection. Ask each provider to map the same scenario, identify the decision owner, show the handoff record, and explain how a supervisor would review it. Compare the evidence and operating choices instead of rewarding the most confident presentation. Call Center Offshore can help scope a narrow Philippines-based support workflow, document the controls, and prepare a quality review before more work is added. See ${t.service} for the related service path.`,
  ];
}

export const september18BlogPosts: readonly September18BlogPost[] = topics.map(t => ({
  slug:t.slug,title:t.title,excerpt:t.excerpt,minutes:11,focus:t.focus,question:t.question,
  published:'2026-09-18',modified:'2026-09-18',body:article(t),
}));
