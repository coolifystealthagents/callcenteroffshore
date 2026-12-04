export type September22BlogPost = {
  slug: string; title: string; excerpt: string; minutes: number; focus: string;
  question: string; published: '2026-09-22'; modified: '2026-09-22'; body: readonly string[];
};

type Topic = {
  slug:string; title:string; excerpt:string; focus:string; question:string;
  trigger:string; record:string; boundary:string; example:string; measure:string;
  owner:string; authority:string; source:string; service:string;
};

const topics: readonly Topic[] = [
  ];

function article(t: Topic): readonly string[] {
  return [
    `${t.question} Start with the operating decision rather than a generic policy. The trigger is ${t.trigger}. Define the smallest unit of work, the customer consequence of delay, and the moment when the frontline role must stop. This turns ${t.focus} into a process that a buyer can inspect during selection, launch, and routine governance instead of relying on a broad assurance.`,
    `Build the working record before training begins. Capture ${t.record}. Put those fields in the system where the work is completed and make required items visible to the receiving shift. A separate spreadsheet can help with analysis, but it should not become a hidden second queue. Use plain labels, controlled options where they reduce ambiguity, and a short note for facts that do not fit the expected path.`,
    `Make decision rights explicit. ${t.authority} Publish the primary owner, an available backup, the covered hours, and the route when neither can respond. “Ask a supervisor” is not a complete control when the supervisor cannot make the decision. A useful escalation states what happened, what has been verified, what remains uncertain, what response is needed, and when the customer next expects an update.`,
    `Protect the boundary: ${t.boundary}. Give agents a natural sentence that explains the limit without blaming another team or exposing internal controls. Then give them a safe action they can actually perform. A stop rule without a reachable next step strands the customer; an escalation path without a stop rule invites well-meaning improvisation. Test both elements together.`,
    `Consider a realistic case. ${t.example} Walk the case through a routine path, an ambiguous path, and a high-consequence exception. Add a failed system, an absent owner, and a contact near the end of a shift. These variations expose assumptions about access, schedules, data, and authority that a tidy desktop exercise often misses. Record every change the walkthrough produces.`,
    `For a Philippines-based delivery team, map time zones by named location and date rather than using labels such as “overnight” or “end of day.” Show the customer-facing service window, provider shift, client approval window, holidays, daylight-saving changes in customer markets, and the handoff overlap. The team should know which calendar controls a promise and what happens when local dates differ.`,
    `Train with evidence. Begin with the written rule and two annotated examples, then let the agent practice in the actual tool or a faithful test environment. Score observable behavior: accurate verification, correct record, boundary language, ownership, and customer update. A quiz can check recall, but it cannot demonstrate that the person can navigate a broken handoff while a customer is waiting.`,
    `Monitor ${t.measure}. Keep counts and rates beside the eligible population and review them by queue, shift, request type, and experience level. A single blended average can conceal a small but important failure path. Preserve the source record behind each exception, distinguish a confirmed cause from a working hypothesis, and state data limitations before turning a pattern into a performance conclusion.`,
    `Ownership belongs with ${t.owner}. That owner should run a short exception review while the workflow is new, approve corrections, and set the next review date. Separate provider actions from client decisions so neither side assumes the other accepted a risk. When an exception affects a customer promise, name who will update the customer even if the root cause belongs elsewhere.`,
    `Use authoritative sources carefully. ${t.source} A framework can identify a control area, but it cannot prove that a provider follows it or that one implementation meets every legal duty. Check current source versions when the rule can change. Ask for local evidence such as configuration records, sampled cases, access logs, approved policies, schedules, recordings, and accepted handoffs.`,
    `Launch narrowly. Choose one queue, a defined coverage window, a start date, and a preselected review sample. Keep a rollback or containment option where a new rule could expose data or strand work. During the first week, review what occurred, which instruction applied, what evidence was missing, who owns the correction, and whether any customer still needs an update. Expand after the ordinary and exception paths both work.`,
    `A buyer can use the same method when comparing providers. Give each bidder one scenario, request the record and authority map, and ask how the team would prove completion. Compare the operating evidence rather than presentation confidence. Call Center Offshore can help scope a controlled Philippines-based workflow, document handoffs, and prepare the first review. See ${t.service} for the related service path.`,
  ];
}

export const september22BlogPosts: readonly September22BlogPost[] = topics.map(t => ({
  slug:t.slug,title:t.title,excerpt:t.excerpt,minutes:11,focus:t.focus,question:t.question,
  published:'2026-09-22',modified:'2026-09-22',body:article(t),
}));
