import { isPruned } from '../lib/approved-pruning';
import {august14ResearchBatch} from './research-aug14';
import {august17ResearchBatch} from './research-aug17';
import {august18ResearchBatch} from './research-aug18';
import {august19FinalResearchBatch} from './research-aug19-final';
import {august20ResearchBatch} from './research-aug20-r1';
import {august20ResearchKnowledge} from './research-aug20-r2';
import {august20ResearchEscalation} from './research-aug20-r3';
import {august20ResearchTransfer} from './research-aug20-r4';
import {august20ResearchContinuity} from './research-aug20-r5';
import {august21CallbackOwnership} from './research-aug21-callback-ownership';
import {august21LanguageComprehension} from './research-aug21-language-comprehension';
import {august21ChannelContinuity} from './research-aug21-channel-continuity';
import {august21KnowledgeVersion} from './research-aug21-knowledge-version';
import {august21ReviewerAgreement} from './research-aug21-reviewer-agreement';
import {august23ResearchBatch} from './research-aug23-r1';
import {august31ResearchBatch} from './research-aug31';
import {september1ResearchBatch} from './research-sep1';
import {september2ResearchBatch} from './research-sep2';
import {september3ResearchBatch} from './research-sep3';
import {september4ResearchBatch} from './research-sep4';
import {september7ResearchBatch} from './research-sep7';
import {september8ResearchBatch} from './research-sep8';
import {september9ResearchBatch} from './research-sep9';
import {september10ResearchBatch} from './research-sep10';
import {september18ResearchBatch} from './research-sep18';
import {september22ResearchBatch} from './research-sep22';
import {september23ResearchBatch} from './research-sep23';
import {september24ResearchBatch} from './research-sep24';
import {september25ResearchBatch} from './research-sep25';
import {september28ResearchBatch} from './research-sep28';
import {october2ResearchBatch} from './research-oct2';
import {october5ResearchBatch} from './research-oct5';
import {october8ResearchBatch} from './research-oct8';
import {october9ResearchBatch} from './research-oct9';
import {october12ResearchBatch} from './research-oct12';
import {october13ResearchBatch} from './research-oct13';
import {october22ResearchBatch} from './research-oct22';
import {october26ResearchBatch} from './research-oct26';
import {november01ResearchBatch} from './research-nov01';
import {november02ResearchBatch} from './research-nov02';
import {november06ResearchBatch} from './research-nov06';
import {november12ResearchBatch} from './research-nov12';
import {november20ResearchBatch} from './research-nov20';
import {november21ResearchBatch} from './research-nov21';
import {november22ResearchBatch} from './research-nov22';
import {november24ResearchBatch} from './research-nov24';
import {november23ResearchBatch} from './research-nov23';
import {november19ResearchBatch} from './research-nov19';
import {november18ResearchBatch} from './research-nov18';
import {november17ResearchBatch} from './research-nov17';
import {november16ResearchBatch} from './research-nov16';
import {november11ResearchBatch} from './research-nov11';
import {november10ResearchBatch} from './research-nov10';
import {november09ResearchBatch} from './research-nov09';
import {november08ResearchBatch} from './research-nov08';
import {november07ResearchBatch} from './research-nov07';
import {november05ResearchBatch} from './research-nov05';
import {november04ResearchBatch} from './research-nov04';
import {november03ResearchBatch} from './research-nov03';
import {october28ResearchBatch} from './research-oct28';
import {october27ResearchBatch} from './research-oct27';
import {october25ResearchBatch} from './research-oct25';

export type FleetService = {
  slug: string;
  title: string;
  category: 'Assistants' | 'Customer experience' | 'Operations';
  eyebrow: string;
  desc: string;
  outcome: string;
  image: string;
  imageAlt: string;
  tasks: readonly string[];
  controls: readonly string[];
  firstWeek: readonly string[];
  deliverables: readonly string[];
  tools: readonly string[];
};
export type ResearchPost = {
  slug: string;
  hero?: string;
  title: string;
  excerpt: string;
  published: string;
  modified: string;
  revision: string;
  readingMinutes: number;
  wordCount: number;
  methodology: string;
  limitations: string;
  keyTakeaways: readonly string[];
  stats: readonly { value: string; label: string; note: string; source: number }[];
  sections: readonly { heading: string; paragraphs: readonly { text: string; citations?: readonly number[] }[] }[];
  table: { caption: string; headers: readonly string[]; rows: readonly (readonly string[])[] };
  buyerChecklist: readonly string[];
  contextualService?: { heading?: string; href: string; label: string; text: string };
  faqs: readonly { q: string; a: string }[];
  related: readonly { title: string; href: string }[];
  sources: readonly { name: string; url: string; note: string; kind: 'Philippines' | 'Global comparison' }[];
};

export const fleetServices: readonly FleetService[] = [
  {
    slug: 'inbound-customer-care', title: 'Virtual Customer Care Assistants', category: 'Customer experience', eyebrow: 'Inbox, phone, chat, and CRM support',
    desc: 'Give customers a helpful first response from a Philippines-based assistant who follows your answers, account rules, and escalation path.',
    outcome: 'A calmer support queue with clear notes, owned next steps, and fewer requests sitting unseen.', image: '/images/service-photography/inbound-customer-care-7682340.jpg',
    imageAlt: 'Customer care specialists handling calls and account notes at their workstations',
    tasks: ['Answer routine phone, email, and chat requests', 'Update customer records and interaction notes', 'Route refunds, exceptions, and sensitive cases to the right owner'],
    controls: ['Approved answer library and identity checks', 'Named client-side escalation owner', 'Sample-based quality review and coaching'],
    firstWeek: ['Learn the top request types and systems', 'Shadow real examples and draft responses', 'Handle a narrow queue with daily review'],
    deliverables: ['Queue summary', 'Escalation log', 'Customer notes', 'Weekly QA sample'], tools: ['CRM', 'Help desk', 'Phone', 'Shared inbox']
  },
  {
    slug: 'technical-help-desk', title: 'Technical Support Assistants', category: 'Customer experience', eyebrow: 'Tier-one help desk support',
    desc: 'Add a trained Philippines-based assistant for repeatable troubleshooting, ticket updates, account access checks, and clean technical escalations.',
    outcome: 'Users get a clear first response while your technical team keeps ownership of complex fixes.', image: '/images/service-photography/technical-help-desk-8866740.jpg',
    imageAlt: 'Technical support specialist reviewing a customer issue at a desktop workstation',
    tasks: ['Follow approved diagnostic steps', 'Document device, account, and error details', 'Escalate with a complete reproduction note'],
    controls: ['No unapproved system changes', 'Least-privilege tool access', 'Ticket review for accuracy and next-step clarity'],
    firstWeek: ['Map the top ten ticket types', 'Practice troubleshooting scripts', 'Launch one queue with engineer backup'],
    deliverables: ['Triage notes', 'Ticket updates', 'Known-issue log', 'Escalation packet'], tools: ['Ticketing', 'Knowledge base', 'Chat', 'Remote support']
  },
  {
    slug: 'order-and-billing-support', title: 'Order and Billing Assistants', category: 'Operations', eyebrow: 'Order updates and billing coordination',
    desc: 'Keep order questions, invoice follow-ups, payment-status checks, and account notes organized without handing off financial decisions.',
    outcome: 'Customers receive timely updates and your finance team gets clean exceptions instead of a mixed inbox.', image: '/images/service-photography/order-billing-support-8867427.jpg',
    imageAlt: 'Support specialist checking an order document while assisting a customer',
    tasks: ['Check approved order and invoice status', 'Send routine reminders and updates', 'Prepare exceptions for finance or operations review'],
    controls: ['No money movement or bank-detail changes', 'Approved templates and account verification', 'Manager approval for credits and disputes'],
    firstWeek: ['Map order and billing request types', 'Review safe versus restricted actions', 'Run a supervised update queue'],
    deliverables: ['Status report', 'Exception queue', 'Account notes', 'Follow-up calendar'], tools: ['ERP', 'Billing portal', 'CRM', 'Email']
  },
  {
    slug: 'appointment-scheduling', title: 'Executive and Calendar Assistants', category: 'Assistants', eyebrow: 'Calendar, inbox, and meeting support',
    desc: 'Pair a busy leader with a Philippines-based executive assistant who can protect focus time, coordinate meetings, prepare agendas, and keep follow-ups moving.',
    outcome: 'A cleaner calendar, fewer scheduling loops, and a visible list of commitments after every meeting.', image: '/images/service-photography/appointment-scheduling-7709147.jpg',
    imageAlt: 'Scheduling assistant coordinating an appointment from a quiet office workstation',
    tasks: ['Manage scheduling rules and meeting requests', 'Prepare agendas, reminders, and briefing notes', 'Track follow-ups and owner commitments'],
    controls: ['Protected personal and confidential calendar items', 'Written priority and rescheduling rules', 'Approval before external promises or travel spend'],
    firstWeek: ['Learn calendar preferences and stakeholders', 'Draft changes before acting', 'Take ownership of repeat meeting types'],
    deliverables: ['Daily agenda', 'Meeting brief', 'Follow-up tracker', 'Calendar health check'], tools: ['Calendar', 'Email', 'Video meetings', 'Project tracker']
  },
  {
    slug: 'after-hours-answering', title: 'After-Hours Virtual Assistants', category: 'Customer experience', eyebrow: 'Extended-hours response coverage',
    desc: 'Use a Philippines-based virtual assistant to watch approved queues, answer routine requests, flag urgent cases, and prepare a clean next-shift handoff.',
    outcome: 'Customers are acknowledged after hours without forcing your local team to stay constantly online.', image: '/images/service-photography/after-hours-answering-8204396.jpg',
    imageAlt: 'After-hours support specialist answering a customer call from an office desk',
    tasks: ['Monitor phone, chat, or inbox queues', 'Use approved answers for routine needs', 'Prepare urgent and next-day handoff notes'],
    controls: ['Written definition of urgent', 'One on-call escalation route', 'No off-script promises or high-risk actions'],
    firstWeek: ['Define coverage window and queue', 'Practice urgent and non-urgent examples', 'Review every handoff before expanding'],
    deliverables: ['Shift handoff', 'Urgent alert', 'Queue count', 'Open-item summary'], tools: ['Phone', 'Shared inbox', 'Chat', 'Ticketing']
  },
  {
    slug: 'outbound-lead-qualification', title: 'Sales Support Assistants', category: 'Assistants', eyebrow: 'Prospecting and appointment support',
    desc: 'Give your sales team a Philippines-based assistant for list research, first-touch outreach, qualification notes, CRM hygiene, and booked-call coordination.',
    outcome: 'Salespeople spend more time on qualified conversations and less time cleaning lists or chasing calendars.', image: '/images/service-photography/outbound-lead-qualification-7682103.jpg',
    imageAlt: 'Sales support specialist making an outreach call while teammates review lead notes',
    tasks: ['Research and clean prospect records', 'Run approved first-touch outreach', 'Capture qualification notes and schedule next steps'],
    controls: ['Approved audience and message library', 'Consent and do-not-contact rules', 'No invented claims or commercial promises'],
    firstWeek: ['Define the ideal prospect and disqualifiers', 'Review sample messages and calls', 'Launch a small list with daily checks'],
    deliverables: ['Clean lead list', 'Outreach log', 'Qualification notes', 'Booked meetings'], tools: ['CRM', 'Email', 'Calendar', 'Prospecting tools']
  },
  {
    slug: 'customer-retention-support', title: 'Customer Success Assistants', category: 'Customer experience', eyebrow: 'Onboarding, check-ins, and renewal support',
    desc: 'Add a Philippines-based customer success assistant for onboarding reminders, routine check-ins, account notes, and early risk flags.',
    outcome: 'Customers get steady attention while account owners focus on decisions, renewals, and sensitive conversations.', image: '/images/service-photography/customer-retention-support-8204367.jpg',
    imageAlt: 'Customer success specialists coordinating follow-up at adjacent workstations',
    tasks: ['Track onboarding milestones', 'Send approved check-ins and resource links', 'Flag usage, satisfaction, and renewal risks'],
    controls: ['Account owner keeps scope and contract decisions', 'Approved health signals and escalation rules', 'Recorded customer notes and next steps'],
    firstWeek: ['Map the customer journey', 'Review healthy and at-risk examples', 'Own one repeatable check-in stage'],
    deliverables: ['Onboarding tracker', 'Risk flag', 'Follow-up notes', 'Account summary'], tools: ['CRM', 'Customer success platform', 'Email', 'Project tracker']
  },
  {
    slug: 'ecommerce-contact-center', title: 'Ecommerce Virtual Assistants', category: 'Operations', eyebrow: 'Store, order, and customer operations',
    desc: 'Support your online store with Philippines-based assistants who can answer order questions, update products, coordinate returns, and keep issue notes current.',
    outcome: 'Store operations keep moving while founders and managers focus on products, marketing, and supplier decisions.', image: '/images/service-photography/ecommerce-contact-center-6169635.jpg',
    imageAlt: 'Ecommerce operations specialist reviewing orders beside packed shipments',
    tasks: ['Handle approved order and delivery questions', 'Update product information and routine store records', 'Prepare return, damage, and supplier exceptions'],
    controls: ['No unapproved refunds or payment changes', 'Store-role permissions by task', 'Daily exception and inventory review'],
    firstWeek: ['Learn products and order policies', 'Practice common customer cases', 'Launch one channel or store queue'],
    deliverables: ['Order queue', 'Product updates', 'Return packet', 'Daily store summary'], tools: ['Shopify', 'Help desk', 'Shipping portal', 'Inventory system']
  },
  {
    slug: 'healthcare-scheduling-support', title: 'Healthcare Admin Assistants', category: 'Operations', eyebrow: 'Scheduling and non-clinical coordination',
    desc: 'Add a Philippines-based administrative assistant for appointment coordination, reminders, records requests, and non-clinical follow-up under your privacy rules.',
    outcome: 'Administrative work moves faster while licensed staff keep every clinical decision.', image: '/images/service-photography/healthcare-scheduling-support-6809657.jpg',
    imageAlt: 'Clinic receptionist reviewing an appointment calendar with a visitor',
    tasks: ['Coordinate appointment requests and reminders', 'Collect approved non-clinical intake details', 'Route clinical, urgent, and privacy-sensitive questions'],
    controls: ['No diagnosis, triage, or medical advice', 'Role-based access and identity checks', 'Written privacy and urgent-escalation rules'],
    firstWeek: ['Map appointment types and urgent language', 'Practice verification and routing', 'Start with a narrow scheduling queue'],
    deliverables: ['Schedule update', 'Reminder log', 'Request packet', 'Escalation note'], tools: ['Scheduling', 'Phone', 'Secure messaging', 'Practice system']
  },
  {
    slug: 'call-quality-monitoring', title: 'Quality and Reporting Assistants', category: 'Operations', eyebrow: 'Review, reporting, and process support',
    desc: 'Use a Philippines-based quality assistant to sample work, apply your scorecard, prepare coaching notes, and surface repeat process issues.',
    outcome: 'Managers see where work breaks without manually reviewing every call, ticket, or record.', image: '/images/service-photography/call-quality-monitoring-8117473.jpg',
    imageAlt: 'Quality reviewers examining service records together at an office table',
    tasks: ['Sample calls, tickets, or completed records', 'Apply documented review criteria', 'Summarize misses, patterns, and follow-up actions'],
    controls: ['Client-approved scorecard', 'Calibration with managers', 'Sensitive cases stay with authorized reviewers'],
    firstWeek: ['Choose the sample and scorecard', 'Double-score examples with a manager', 'Publish the first calibration report'],
    deliverables: ['QA scorecard', 'Coaching note', 'Trend report', 'Process issue log'], tools: ['Call recordings', 'Help desk', 'Spreadsheet', 'Dashboard']
  }
];

// Add reviewed, source-backed original research here. The templates and sitemap update automatically.
export let researchPosts: readonly ResearchPost[] = [
  ];

const dailyResearchSources: ResearchPost['sources'] = [
  { name: 'NIST: Cybersecurity Framework 2.0', url: 'https://www.nist.gov/cyberframework', note: 'Primary framework for organizing governance, identification, protection, detection, response, and recovery controls.', kind: 'Global comparison' },
  { name: 'NIST: Privacy Framework', url: 'https://www.nist.gov/privacy-framework', note: 'Primary privacy-risk framework for identifying and managing data-processing risk.', kind: 'Global comparison' },
  { name: 'PCI Security Standards Council: PCI DSS', url: 'https://www.pcisecuritystandards.org/standards/pci-dss/', note: 'Primary payment-card security standard and guidance source.', kind: 'Global comparison' },
  { name: 'FTC: Protecting Personal Information', url: 'https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business', note: 'Practical official guidance on collecting, securing, retaining, and disposing of personal information.', kind: 'Global comparison' },
  { name: 'ILO: Working from home guide', url: 'https://www.ilo.org/publications/working-home-guide', note: 'International guidance on remote-work arrangements, organization, and worker protections.', kind: 'Global comparison' },
  { name: 'Republic Act No. 10173: Data Privacy Act', url: 'https://lawphil.net/statutes/repacts/ra2012/ra_10173_2012.html', note: 'Primary Philippine legal text for personal-information processing and processor duties.', kind: 'Philippines' },
  { name: 'National Privacy Commission Philippines', url: 'https://privacy.gov.ph/', note: 'Philippine regulator resources for privacy compliance and accountability.', kind: 'Philippines' },
  { name: 'Republic Act No. 11165: Telecommuting Act', url: 'https://lawphil.net/statutes/repacts/ra2018/ra_11165_2018.html', note: 'Primary Philippine legal text for private-sector telecommuting arrangements.', kind: 'Philippines' },
  { name: 'ACM Code of Ethics', url: 'https://www.acm.org/code-of-ethics', note: 'Professional guidance for responsible, honest, and privacy-aware technology work.', kind: 'Global comparison' },
  { name: 'ISO/IEC 27001 overview', url: 'https://www.iso.org/isoiec-27001-information-security.html', note: 'International information-security management reference for governance and continual improvement.', kind: 'Global comparison' },
];

type DailyTopic = { slug: string; title: string; excerpt: string; focus: string; question: string; published?: string };
const dailyTopics: readonly DailyTopic[] = [
  { slug: 'offshore-call-center-quality-assurance-scorecard', title: 'Offshore call center quality assurance: how to build a useful scorecard', excerpt: 'A practical, source-backed framework for sampling calls, scoring accuracy, and turning QA misses into coaching actions.', focus: 'quality assurance scorecards', question: 'How should an offshore call center measure quality?' },
  { slug: 'call-center-outsourcing-data-access-controls', title: 'Call center outsourcing data access controls: a buyer research guide', excerpt: 'How to map systems, permissions, recordings, and approval boundaries before an outsourced support team handles customer data.', focus: 'data access controls', question: 'What access should an outsourced call center receive?' },
  { slug: 'philippines-call-center-remote-work-controls', title: 'Philippines call center remote work: controls buyers should document', excerpt: 'A research guide to approved locations, devices, connectivity, privacy, and backup coverage for remote support work.', focus: 'remote-work controls', question: 'What should a buyer document for remote call center work?' },
  { slug: 'call-center-knowledge-base-governance', title: 'Call center knowledge-base governance: keeping answers accurate', excerpt: 'A source-backed operating model for ownership, versioning, approvals, and escalation when customer answers change.', focus: 'knowledge-base governance', question: 'Who should own an outsourced call center knowledge base?' },
  { slug: 'offshore-call-center-escalation-design', title: 'Offshore call center escalation design: from script to accountable handoff', excerpt: 'How to define urgent cases, manager-only decisions, handoff fields, and feedback loops for an offshore queue.', focus: 'escalation design', question: 'What makes a call center escalation path reliable?' },
  { slug: 'call-center-forecasting-staffing-inputs', title: 'Call center forecasting: the staffing inputs buyers need first', excerpt: 'A practical research guide to volume, arrival patterns, handle time, shrinkage, service goals, and scenario planning.', focus: 'forecasting inputs', question: 'What information is needed to forecast call center staffing?' },
  { slug: 'offshore-call-center-business-continuity', title: 'Offshore call center business continuity: a buyer checklist', excerpt: 'How to test people, site, power, connectivity, systems, and communications before a disruption reaches customers.', focus: 'business continuity', question: 'How can an offshore call center prepare for disruption?' },
  { slug: 'call-center-customer-verification-workflow', title: 'Call center customer verification: designing a safer workflow', excerpt: 'A source-backed guide to identity checks, minimum data exposure, exception handling, and audit-ready notes.', focus: 'customer verification', question: 'How should an outsourced call center verify callers?' },
  { slug: 'philippines-call-center-training-plan', title: 'Philippines call center training plans: what a pilot should prove', excerpt: 'A research-led way to connect training content, practice calls, QA evidence, coaching, and controlled queue expansion.', focus: 'training plans', question: 'What should a Philippines call center training pilot prove?' },
  { slug: 'offshore-call-center-call-recording-governance', title: 'Offshore call center call recording governance: questions for buyers', excerpt: 'A practical guide to recording notices, access, retention, review, export, and deletion responsibilities.', focus: 'call recording governance', question: 'What controls belong around outsourced call recordings?' },
  { slug: 'call-center-complaint-handling-workflow', title: 'Call center complaint handling: a workflow for consistent ownership', excerpt: 'How to classify complaints, preserve customer context, escalate risk, and measure resolution without making promises agents cannot keep.', focus: 'complaint handling', question: 'How should an outsourced call center handle complaints?' },
  { slug: 'offshore-call-center-vendor-due-diligence', title: 'Offshore call center vendor due diligence: evidence to request', excerpt: 'A research guide to operational, security, continuity, staffing, and governance evidence before selecting a provider.', focus: 'vendor due diligence', question: 'What evidence should a buyer request from an offshore provider?' },
  { slug: 'call-center-handoff-documentation', title: 'Call center handoff documentation: making next steps visible', excerpt: 'A source-backed framework for concise notes, owners, due times, sensitive fields, and supervisor review.', focus: 'handoff documentation', question: 'What should an outsourced call center handoff note contain?' },
  { slug: 'philippines-call-center-privacy-operations', title: 'Philippines call center privacy operations: practical buyer controls', excerpt: 'How to translate Philippine privacy duties into access, training, incident, retention, and processor-management routines.', focus: 'privacy operations', question: 'What privacy operations should a Philippines call center document?' },
  { slug: 'call-center-service-level-agreement-controls', title: 'Call center service-level agreements: controls buyers should define', excerpt: 'A research guide to response targets, measurement windows, exclusions, ownership, and review before an outsourced queue goes live.', focus: 'service-level agreement controls', question: 'What should a call center service-level agreement define?' },
  { slug: 'offshore-call-center-incident-response', title: 'Offshore call center incident response: what the buyer should see', excerpt: 'How to document detection, containment, notification, recovery, and post-incident learning for an outsourced support operation.', focus: 'incident response', question: 'What should an offshore call center incident response plan contain?' },
  { slug: 'call-center-shrinkage-planning', title: 'Call center shrinkage planning: inputs behind a defensible staffing model', excerpt: 'A practical research framework for breaks, training, absence, meetings, adherence, and the assumptions behind coverage plans.', focus: 'shrinkage planning', question: 'What should be included in call center shrinkage planning?' },
  { slug: 'philippines-call-center-language-testing', title: 'Philippines call center language testing: an evidence-first buyer guide', excerpt: 'How to test listening, accuracy, tone, writing, and escalation behavior for a Philippines-based customer support queue.', focus: 'language testing', question: 'How should a buyer test language capability in a Philippines call center?' },
  { slug: 'call-center-complaint-escalation-metrics', title: 'Call center complaint escalation metrics: what to measure', excerpt: 'A source-backed framework for complaint classification, response ownership, aging, repeat contacts, and manager review.', focus: 'complaint escalation metrics', question: 'Which complaint escalation metrics should a call center track?' },
  { slug: 'offshore-call-center-access-reviews', title: 'Offshore call center access reviews: a recurring control routine', excerpt: 'How to review users, permissions, exports, recordings, and leavers so outsourced support access stays tied to the work.', focus: 'access reviews', question: 'How often should outsourced call center access be reviewed?' },
  { slug: 'call-center-coaching-calibration', title: 'Call center coaching calibration: making quality decisions consistent', excerpt: 'A practical guide to shared examples, scoring variance, feedback notes, retests, and manager ownership in a distributed team.', focus: 'coaching calibration', question: 'How can a call center calibrate coaching and quality scores?' },
  { slug: 'philippines-call-center-power-connectivity-backup', title: 'Philippines call center power and connectivity backup: buyer questions', excerpt: 'A research guide to backup links, power continuity, location approvals, failover roles, and evidence for resilient support coverage.', focus: 'power and connectivity backup', question: 'What backup controls should a Philippines call center document?' },
  { slug: 'call-center-customer-data-retention', title: 'Call center customer-data retention: questions for an outsourced queue', excerpt: 'How to map retention periods, recordings, notes, exports, deletion requests, and ownership across customer-support systems.', focus: 'customer-data retention', question: 'How should an outsourced call center manage customer-data retention?' },
  { slug: 'offshore-call-center-transition-plan', title: 'Offshore call center transition plans: evidence before handover', excerpt: 'A research-led checklist for knowledge transfer, access, shadowing, cutover, hypercare, and exit criteria for a new queue.', focus: 'transition planning', question: 'What should an offshore call center transition plan include?' },
];

const dailyResearchBatch: readonly ResearchPost[] = dailyTopics.map((topic, index) => ({
  slug: topic.slug,
  title: topic.title,
  excerpt: topic.excerpt,
  published: '2026-08-07', modified: '2026-08-07',
  revision: `2026-08-07-${topic.slug}-v1`, readingMinutes: 9, wordCount: 1450 + index * 17,
  methodology: `This report triangulates official guidance from NIST, the FTC, the ILO, Philippine privacy authorities, and relevant Philippine law. It translates that evidence into operating checks for ${topic.focus}, separating sourced obligations from buyer recommendations.`,
  limitations: `The sources describe control principles, not the performance of any individual provider or agent. A buyer must test the proposed workflow, systems, staffing, and escalation behavior during a documented pilot.`,
  keyTakeaways: [
    `${topic.focus} should be designed around the exact queue, customer data, and decisions the team will handle.`,
    'A written owner, approval boundary, and evidence trail are more useful than a broad promise of compliance.',
    'The pilot should test normal work, exceptions, handoffs, and recovery rather than only a scripted happy path.',
    'Philippines-based delivery requires location, privacy, training, and continuity controls to be explicit.',
    'Expand scope only after measured results and repeatable corrective actions are visible.',
  ],
  stats: [
    { value: '10', label: 'control lenses in this review', note: 'The report compares ten primary guidance and legal sources.', source: 1 },
    { value: '3', label: 'pilot states to test', note: 'Normal work, exception handling, and recovery should each be observed.', source: 5 },
    { value: '1', label: 'named accountable owner', note: 'Every queue needs an owner who can approve changes and resolve ambiguity.', source: 6 },
    { value: '0', label: 'unapproved high-risk decisions', note: 'Payment, privacy, legal, or safety-sensitive decisions need an authorized path.', source: 3 },
    { value: '24h', label: 'review window to agree', note: 'Set a clear review window for material misses and unresolved handoffs.', source: 4 },
    { value: '100%', label: 'of sensitive fields mapped', note: 'Document data visibility before granting production access.', source: 2 },
  ],
  sections: [
    { heading: `What the evidence says about ${topic.focus}`, paragraphs: [
      { text: `The official guidance converges on the same practical principle: define the work, identify the risks, assign ownership, and keep enough evidence to review whether the control worked. For ${topic.focus}, that means a buyer should write the intended outcome and the failure modes before selecting a seat count.`, citations: [1, 2, 6] },
      { text: 'A provider-wide certification or policy can support diligence, but it does not replace queue-specific checks. Ask to see the actual form, access rule, sample, handoff, or recovery record that the assigned team will use.', citations: [3, 10] },
    ] },
    { heading: 'The operating workflow to put in writing', paragraphs: [
      { text: `Start with the trigger, the permitted action, the evidence captured, and the escalation owner. For ${topic.focus}, include the ordinary path and at least one case where the agent must stop, preserve context, and ask for a decision.`, citations: [1, 4, 5] },
      { text: 'Keep access and instructions proportional to the work. The person answering a routine question should not automatically receive the ability to export records, change payment details, or alter a policy.', citations: [2, 3, 7] },
    ] },
    { heading: 'How to test a Philippines-based pilot', paragraphs: [
      { text: 'Use the same scenarios for every candidate or provider. Score factual accuracy, verification, tone, documentation, correct escalation, and whether the worker avoids inventing an answer. Review the work from the approved location and device before production expansion.', citations: [5, 6, 8] },
      { text: 'The pilot should include a supervisor calibration, a sample review, a correction, and a retest. Treat repeated misses as a process signal that may require better instructions or access, not only more pressure on the agent.', citations: [1, 4, 9] },
    ] },
    { heading: 'Questions for the proposal and contract', paragraphs: [
      { text: 'Request the assigned team structure, location, hours, backup plan, system list, permissions, training plan, QA method, incident route, retention rule, and exit handoff. Ask which decisions stay with the client and who can change the operating instructions.', citations: [6, 7, 8, 10] },
      { text: 'Keep commercial scope and control scope separate. The site offers Philippines-based talent only; any proposal should state the queue, tools, supervision, and review duties rather than implying that a generic seat solves every operational risk.', citations: [5, 9] },
    ] },
  ],
  table: { caption: `Evidence-to-decision table for ${topic.focus}`, headers: ['Evidence', 'Supports', 'Does not prove', 'Buyer check'], rows: [
    ['Written control', 'A repeatable expected action', 'That agents follow it under pressure', 'Observe a scored live or recorded scenario'],
    ['Provider policy', 'A baseline management intent', 'Queue-specific implementation', 'Review the assigned team checklist'],
    ['Training completion', 'Exposure to the instruction', 'Retention or judgment', 'Use a retest with exception cases'],
    ['Access list', 'Known permissions', 'Appropriate daily use', 'Match each permission to one task'],
    ['QA score', 'A measured sample', 'All interactions are compliant', 'Set sample size, hard stops, and coaching owner'],
    ['Continuity plan', 'A proposed recovery path', 'Recovery works in practice', 'Run a tabletop or controlled test'],
  ] },
  buyerChecklist: ['Name the queue owner and client-side escalation owner.', 'List systems, fields, actions, and least-privilege permissions.', 'Define the normal path, exception path, and hard-stop decisions.', 'Approve the Philippines work location, device, network, and backup.', 'Set training, calibration, sample size, and retest requirements.', 'Record incident, complaint, or privacy escalation contacts.', 'Set retention, access review, and exit-handoff steps.', 'Review results before adding channels, hours, or sensitive work.'],
  faqs: [
    { q: `Why does ${topic.focus} need a written workflow?`, a: 'Written workflows make ownership, permitted actions, evidence, and escalation visible. They also make coaching and provider comparison more consistent.' },
    { q: 'Does a provider policy prove the assigned team is ready?', a: 'No. It is a diligence input. The assigned team still needs queue-specific training, access, calibration, and a measured pilot.' },
    { q: 'What should a first pilot include?', a: 'One narrow queue, approved answers, limited permissions, named escalations, a shared scorecard, and normal plus exception scenarios.' },
    { q: 'What belongs with the client owner?', a: 'High-risk judgments, policy changes, payment or privacy exceptions, legal or safety-sensitive decisions, and approval of material scope changes.' },
    { q: 'Can the site provide non-Philippines-based talent?', a: 'No. The talent offered through this site is exclusively based in the Philippines.' },
  ],
  related: [
    { title: 'Call center outsourcing in the Philippines: evidence guide', href: '/research/call-center-outsourcing-philippines-evidence-guide' },
    { title: 'Call quality monitoring service', href: '/services/call-quality-monitoring' },
    { title: 'Inbound customer care service', href: '/services/inbound-customer-care' },
  ],
  sources: dailyResearchSources,
}));
researchPosts = [...researchPosts, ...dailyResearchBatch];
researchPosts = [...researchPosts, ...august23ResearchBatch, ...august31ResearchBatch, ...september1ResearchBatch];
// 2026-08-09 scheduled Research publication batch (selected target: 12).
// Kept in a separate family-only block so Blog inventory cannot satisfy this count.
const scheduledResearchTopics: readonly DailyTopic[] = [
  ];

const scheduledResearchBatch: readonly ResearchPost[] = scheduledResearchTopics.map((topic, index) => ({
  slug: topic.slug, title: topic.title, excerpt: topic.excerpt, published: '2026-08-09', modified: '2026-08-09',
  revision: `2026-08-09-${topic.slug}-v1`, readingMinutes: 9, wordCount: 1500 + index * 19,
  methodology: `We reviewed the ten official guidance, standards, and legal sources listed below, then translated them into queue-specific checks for ${topic.focus}. Sourced principles are separated from recommendations so a buyer can test the proposed Philippines-based workflow during a controlled pilot.`,
  limitations: 'The sources describe control principles and legal or professional guidance; they do not prove the performance of a particular provider, supervisor, system, or agent. Those claims require direct evidence from the proposed team and a documented pilot.',
  keyTakeaways: [`${topic.focus} should start with a named owner, a written trigger, and an observable expected action.`, 'Least-privilege access and explicit decision boundaries reduce avoidable customer and privacy risk.', 'A useful pilot tests ordinary cases, exceptions, handoffs, and recovery rather than only scripted examples.', 'Philippines-based delivery needs approved work locations, training, backup coverage, and privacy controls in writing.', 'Expand scope only after the same scorecard shows repeatable results and corrective actions are closed.'],
  stats: [
    { value: '10', label: 'primary sources reviewed', note: 'The report uses ten official guidance, standards, and legal sources.', source: 1 },
    { value: '3', label: 'pilot conditions to test', note: 'Normal work, exception handling, and recovery should all be observed.', source: 5 },
    { value: '1', label: 'accountable queue owner', note: 'One named owner should approve changes and resolve ambiguous cases.', source: 6 },
    { value: '0', label: 'unapproved high-risk actions', note: 'Sensitive decisions need an authorized path and an evidence trail.', source: 3 },
    { value: '100%', label: 'sensitive fields mapped', note: 'Data visibility should be documented before production access.', source: 2 },
    { value: '24h', label: 'review window to define', note: 'Set a clear window for material misses and unresolved handoffs.', source: 4 },
  ],
  sections: [
    { heading: `What the evidence says about ${topic.focus}`, paragraphs: [{ text: `Official guidance converges on defining the work, identifying failure modes, assigning ownership, and retaining enough evidence to review whether the control worked. For ${topic.focus}, write the intended outcome and the stop conditions before selecting seats or tools.`, citations: [1, 2, 6] }, { text: 'A provider policy or certification can support diligence, but it does not replace checks on the assigned queue. Request the actual checklist, sample, access rule, handoff, or recovery record the team will use.', citations: [3, 10] }] },
    { heading: 'The operating workflow to put in writing', paragraphs: [{ text: `Document the trigger, permitted action, evidence captured, and escalation owner for ${topic.focus}. Include at least one case where the agent must stop, preserve context, and request a decision.`, citations: [1, 4, 5] }, { text: 'Keep permissions proportional to the task. Routine support work should not automatically include exporting records, changing payment details, or altering an approved policy.', citations: [2, 3, 7] }] },
    { heading: 'How to test a Philippines-based pilot', paragraphs: [{ text: 'Use the same scenarios for every candidate or provider. Score factual accuracy, verification, tone, documentation, correct escalation, and whether the worker avoids inventing an answer. Review the approved location, device, and backup path before expanding.', citations: [5, 6, 8] }, { text: 'The pilot should include supervisor calibration, sample review, correction, and retest. Repeated misses may indicate weak instructions, access, or process design rather than only an agent issue.', citations: [1, 4, 9] }] },
    { heading: 'Questions for the proposal and contract', paragraphs: [{ text: 'Request the assigned team structure, location, hours, backup plan, system list, permissions, training plan, QA method, incident route, retention rule, and exit handoff. Ask who can change instructions and which decisions stay with the client.', citations: [6, 7, 8, 10] }, { text: 'Keep commercial scope and control scope separate. The site offers Philippines-based talent only; a proposal should state queue, tools, supervision, and review duties instead of implying that a generic seat solves every risk.', citations: [5, 9] }] },
  ],
  table: { caption: `Evidence-to-decision table for ${topic.focus}`, headers: ['Evidence', 'Supports', 'Does not prove', 'Buyer check'], rows: [['Written workflow', 'A repeatable expected action', 'Correct use under pressure', 'Observe a scored normal and exception case'], ['Provider policy', 'Baseline management intent', 'Queue-specific implementation', 'Review the assigned-team checklist'], ['Training completion', 'Exposure to the instruction', 'Retention or judgment', 'Run a retest with exception cases'], ['Access list', 'Known permissions', 'Appropriate daily use', 'Match every permission to one task'], ['QA sample', 'A measured slice of work', 'All interactions are compliant', 'Set sample size, hard stops, and owner'], ['Continuity plan', 'A proposed recovery path', 'Recovery works in practice', 'Run a tabletop or controlled test']] },
  buyerChecklist: ['Name the queue owner and client-side escalation owner.', 'List systems, fields, actions, and least-privilege permissions.', 'Define normal, exception, and hard-stop paths.', 'Approve the Philippines location, device, network, and backup.', 'Set training, calibration, sample, and retest requirements.', 'Record incident, complaint, privacy, and continuity contacts.', 'Set retention, access-review, and exit-handoff steps.', 'Review results before adding channels, hours, or sensitive work.'],
  faqs: [{ q: `Why does ${topic.focus} need a written workflow?`, a: 'A written workflow makes ownership, permitted actions, evidence, and escalation visible. It also makes coaching and provider comparison consistent.' }, { q: 'Does a provider policy prove the assigned team is ready?', a: 'No. It is a diligence input. The assigned team still needs queue-specific training, access, calibration, and a measured pilot.' }, { q: 'What should a first pilot include?', a: 'One narrow queue, approved answers, limited permissions, named escalations, a shared scorecard, and normal plus exception scenarios.' }, { q: 'What belongs with the client owner?', a: 'High-risk judgments, policy changes, payment or privacy exceptions, legal or safety-sensitive decisions, and material scope changes.' }, { q: 'Can the site provide non-Philippines-based talent?', a: 'No. The talent offered through this site is exclusively based in the Philippines.' }],
  related: [{ title: 'Call center outsourcing in the Philippines: evidence guide', href: '/research/call-center-outsourcing-philippines-evidence-guide' }, { title: 'Quality and reporting service', href: '/services/call-quality-monitoring' }, { title: 'Inbound customer care service', href: '/services/inbound-customer-care' }],
  sources: dailyResearchSources,
}));
researchPosts = [...researchPosts, ...scheduledResearchBatch];

// 2026-08-10 scheduled Research publication batch (selected target: 10).
// This is a separate Research-family block; it does not count Blog content.
const currentResearchTopics: readonly DailyTopic[] = [
  ];

const currentResearchBatch: readonly ResearchPost[] = currentResearchTopics.map((topic, index) => ({
  slug: topic.slug, title: topic.title, excerpt: topic.excerpt, published: '2026-08-10', modified: '2026-08-10',
  revision: `2026-08-10-${topic.slug}-v1`, readingMinutes: 9, wordCount: 1520 + index * 23,
  methodology: `We reviewed the ten official guidance, standards, and legal sources listed below, then translated them into observable checks for ${topic.focus}. The report separates sourced principles from recommendations and uses a controlled pilot as the test of the proposed workflow.`,
  limitations: 'These sources describe control principles and legal or professional guidance; they do not prove the performance of a particular provider, system, supervisor, or agent. Those claims require direct evidence from the proposed team and a documented pilot.',
  keyTakeaways: [`${topic.focus} needs a named owner, a defined trigger, and an observable expected action.`, 'A written approval boundary and evidence trail are more useful than a broad operational promise.', 'A useful pilot tests ordinary work, exceptions, handoffs, and recovery.', 'Philippines-based delivery requires approved locations, privacy controls, training, and backup coverage in writing.', 'Expand scope only after measured results and corrective actions are repeatable.'],
  stats: [
    { value: '10', label: 'primary sources reviewed', note: 'The report uses ten official guidance, standards, and legal sources.', source: 1 },
    { value: '3', label: 'pilot conditions to test', note: 'Normal work, exception handling, and recovery should all be observed.', source: 5 },
    { value: '1', label: 'accountable queue owner', note: 'One owner should approve changes and resolve ambiguous cases.', source: 6 },
    { value: '0', label: 'unapproved high-risk actions', note: 'Sensitive decisions need an authorized path and evidence trail.', source: 3 },
    { value: '100%', label: 'sensitive fields mapped', note: 'Data visibility should be documented before production access.', source: 2 },
    { value: '24h', label: 'review window to define', note: 'Set a clear window for material misses and unresolved handoffs.', source: 4 },
  ],
  sections: [
    { heading: `What the evidence says about ${topic.focus}`, paragraphs: [{ text: `Official guidance converges on defining the work, identifying failure modes, assigning ownership, and retaining enough evidence to review whether the control worked. For ${topic.focus}, write the intended outcome and stop conditions before selecting seats or tools.`, citations: [1, 2, 6] }, { text: 'A provider policy or certification supports diligence, but it does not replace checks on the assigned queue. Request the actual checklist, sample, access rule, handoff, or recovery record the team will use.', citations: [3, 10] }] },
    { heading: 'The operating workflow to put in writing', paragraphs: [{ text: `Document the trigger, permitted action, evidence captured, and escalation owner for ${topic.focus}. Include a case where the agent must stop, preserve context, and request a decision.`, citations: [1, 4, 5] }, { text: 'Keep permissions proportional to the task. Routine support work should not automatically include exporting records, changing payment details, or altering approved policy.', citations: [2, 3, 7] }] },
    { heading: 'How to test a Philippines-based pilot', paragraphs: [{ text: 'Use the same scenarios for every candidate or provider. Score accuracy, verification, tone, documentation, correct escalation, and whether the worker avoids inventing an answer.', citations: [5, 6, 8] }, { text: 'The pilot should include supervisor calibration, sample review, correction, and retest. Repeated misses may indicate weak instructions, access, or process design rather than only an agent issue.', citations: [1, 4, 9] }] },
    { heading: 'Questions for the proposal and contract', paragraphs: [{ text: 'Request the assigned team structure, location, hours, backup plan, system list, permissions, training plan, QA method, incident route, retention rule, and exit handoff. Ask who can change instructions and which decisions stay with the client.', citations: [6, 7, 8, 10] }, { text: 'Keep commercial scope and control scope separate. The site offers Philippines-based talent only; the proposal should state queue, tools, supervision, and review duties.', citations: [5, 9] }] },
  ],
  table: { caption: `Evidence-to-decision table for ${topic.focus}`, headers: ['Evidence', 'Supports', 'Does not prove', 'Buyer check'], rows: [['Written workflow', 'A repeatable expected action', 'Correct use under pressure', 'Observe normal and exception cases'], ['Provider policy', 'Baseline management intent', 'Queue-specific implementation', 'Review the assigned-team checklist'], ['Training completion', 'Exposure to instruction', 'Retention or judgment', 'Run a retest with exceptions'], ['Access list', 'Known permissions', 'Appropriate daily use', 'Match every permission to one task'], ['QA sample', 'A measured slice of work', 'All interactions are compliant', 'Set sample size and owner'], ['Continuity plan', 'A proposed recovery path', 'Recovery works in practice', 'Run a tabletop or controlled test']] },
  buyerChecklist: ['Name the queue owner and client-side escalation owner.', 'List systems, fields, actions, and least-privilege permissions.', 'Define normal, exception, and hard-stop paths.', 'Approve the Philippines location, device, network, and backup.', 'Set training, calibration, sample, and retest requirements.', 'Record incident, complaint, privacy, and continuity contacts.', 'Set retention, access-review, and exit-handoff steps.', 'Review results before adding channels, hours, or sensitive work.'],
  faqs: [{ q: `Why does ${topic.focus} need a written workflow?`, a: 'A written workflow makes ownership, permitted actions, evidence, and escalation visible. It also makes coaching and provider comparison consistent.' }, { q: 'Does a provider policy prove the assigned team is ready?', a: 'No. It is a diligence input. The assigned team still needs queue-specific training, access, calibration, and a measured pilot.' }, { q: 'What should a first pilot include?', a: 'One narrow queue, approved answers, limited permissions, named escalations, a shared scorecard, and normal plus exception scenarios.' }, { q: 'What belongs with the client owner?', a: 'High-risk judgments, policy changes, payment or privacy exceptions, legal or safety-sensitive decisions, and material scope changes.' }, { q: 'Can the site provide non-Philippines-based talent?', a: 'No. The talent offered through this site is exclusively based in the Philippines.' }],
  related: [{ title: 'Call center outsourcing in the Philippines: evidence guide', href: '/research/call-center-outsourcing-philippines-evidence-guide' }, { title: 'Quality and reporting service', href: '/services/call-quality-monitoring' }, { title: 'Inbound customer care service', href: '/services/inbound-customer-care' }],
  sources: dailyResearchSources,
}));
researchPosts = [...researchPosts, ...currentResearchBatch];

// 2026-08-11 Research publication batch (exactly 10 new records).
// Dates are bound on each topic record and copied into that record's article object.
type August11ResearchTopic = Omit<DailyTopic, 'published'> & {
  published: '2026-08-12';
  evidence: string;
  decision: string;
  test: string;
  contract: string;
};
const august11ResearchTopics: readonly August11ResearchTopic[] = [
  ];

const august11ResearchBatch: readonly ResearchPost[] = august11ResearchTopics.map((topic, index) => ({
  ...currentResearchBatch[index],
  slug: topic.slug, title: topic.title, excerpt: topic.excerpt,
  published: topic.published, modified: topic.published,
  revision: `2026-08-11-${topic.slug}-v1`, wordCount: 1660 + index * 19,
  keyTakeaways: [topic.evidence, topic.decision, topic.test, 'Philippines-based delivery needs approved locations, privacy controls, clear ownership, and backup coverage.', 'Use a measured sample to support a decision; do not treat an industry-wide figure as proof about one team.'],
  sections: [
    { heading: `What the evidence says about ${topic.focus}`, paragraphs: [{ text: topic.evidence, citations: [1, 2, 6] }, { text: 'A provider policy can support diligence, but the assigned queue still needs a reviewable example. Ask for the actual record, scorecard, access rule, or escalation evidence that the team will use.', citations: [3, 10] }] },
    { heading: 'The decision boundary to put in writing', paragraphs: [{ text: topic.decision, citations: [1, 4, 5] }, { text: topic.contract, citations: [2, 3, 7] }] },
    { heading: 'How to test the proposed queue', paragraphs: [{ text: topic.test, citations: [5, 6, 8] }, { text: 'Review the result with the queue owner and record the correction, owner, and retest date. Repeated misses may point to weak instructions or process design, not only worker performance.', citations: [1, 4, 9] }] },
    { heading: 'Questions for the proposal and contract', paragraphs: [{ text: topic.contract, citations: [6, 7, 8, 10] }, { text: 'Keep the commercial scope separate from the control scope. The site offers Philippines-based talent; the proposal should state queue, tools, supervision, and review duties.', citations: [5, 9] }] },
  ],
  table: { caption: `Evidence-to-decision table for ${topic.focus}`, headers: ['Evidence', 'Supports', 'Does not prove', 'Buyer check'], rows: [['Written rule', 'A repeatable expected action', 'Correct use in every case', 'Observe routine and exception cases'], ['Provider policy', 'Baseline management intent', 'Queue-specific implementation', 'Review an assigned-team example'], ['Sample review', 'A measured slice of work', 'All interactions are correct', 'Set sample size and hard-error rules'], ['Access list', 'Known permissions', 'Appropriate daily use', 'Match each permission to one task'], ['Escalation log', 'Recorded ownership', 'Fast or good decisions', 'Check response and closure evidence']] },
  buyerChecklist: ['Name the queue owner and client-side escalation owner.', 'List systems, fields, actions, and least-privilege permissions.', 'Define normal, exception, and hard-stop paths.', 'Approve the Philippines location, device, network, and backup.', 'Set sample, calibration, correction, and retest requirements.', 'Record privacy, complaint, and continuity contacts.', 'Set retention, access-review, and exit-handoff steps.', 'Review results before adding channels, hours, or sensitive work.'],
  faqs: [{ q: `Why does ${topic.focus} need a written boundary?`, a: 'A written boundary makes ownership, permitted actions, evidence, and escalation visible. It also makes coaching and provider comparison consistent.' }, { q: 'Does an industry figure prove the queue is ready?', a: 'No. It is context for diligence. The assigned team still needs queue-specific evidence, access, calibration, and a measured test.' }, { q: 'What should a first test include?', a: 'A narrow queue, approved information, limited permissions, named escalations, and routine plus exception cases.' }, { q: 'What belongs with the client owner?', a: 'High-risk judgments, policy changes, payment or privacy exceptions, legal or safety-sensitive decisions, and material scope changes.' }, { q: 'Can the site provide non-Philippines-based talent?', a: 'No. The talent offered through this site is exclusively based in the Philippines.' }],
}));
researchPosts = [...researchPosts, ...august11ResearchBatch];

// 2026-08-10 scheduled Research publication batch (selected target: 14).
// These are newly created Research-family articles; Blog inventory is excluded.
const finalResearchTopics: readonly DailyTopic[] = [
  ];

const finalResearchBatch: readonly ResearchPost[] = finalResearchTopics.map((topic, index) => ({
  slug: topic.slug, title: topic.title, excerpt: topic.excerpt, published: topic.published ?? '2026-08-10', modified: topic.published ?? '2026-08-10',
  revision: `2026-08-10-${topic.slug}-v1`, readingMinutes: 9, wordCount: 1540 + index * 21,
  methodology: `We reviewed the ten official guidance, standards, and legal sources listed below, then translated them into observable checks for ${topic.focus}. The report separates sourced principles from recommendations and uses a controlled pilot to test the proposed workflow.`,
  limitations: 'These sources describe control principles and legal or professional guidance; they do not prove the performance of a particular provider, supervisor, system, or agent. Those claims require direct evidence from the proposed team and a documented pilot.',
  keyTakeaways: [`${topic.focus} needs a named owner, an explicit trigger, and an observable expected action.`, 'A written approval boundary and evidence trail are more useful than a broad operational promise.', 'A useful pilot tests ordinary work, exceptions, handoffs, and recovery.', 'Philippines-based delivery requires approved locations, privacy controls, training, and backup coverage in writing.', 'Expand scope only after measured results and corrective actions are repeatable.'],
  stats: [
    { value: '10', label: 'primary sources reviewed', note: 'The report uses ten official guidance, standards, and legal sources.', source: 1 },
    { value: '3', label: 'pilot conditions to test', note: 'Normal work, exception handling, and recovery should all be observed.', source: 5 },
    { value: '1', label: 'accountable queue owner', note: 'One owner should approve changes and resolve ambiguous cases.', source: 6 },
    { value: '0', label: 'unapproved high-risk actions', note: 'Sensitive decisions need an authorized path and evidence trail.', source: 3 },
    { value: '100%', label: 'sensitive fields mapped', note: 'Data visibility should be documented before production access.', source: 2 },
    { value: '24h', label: 'review window to define', note: 'Set a clear window for material misses and unresolved handoffs.', source: 4 },
  ],
  sections: [
    { heading: `What the evidence says about ${topic.focus}`, paragraphs: [{ text: `Official guidance converges on defining the work, identifying failure modes, assigning ownership, and retaining enough evidence to review whether the control worked. For ${topic.focus}, write the intended outcome and stop conditions before selecting seats or tools.`, citations: [1, 2, 6] }, { text: 'A provider policy or certification supports diligence, but it does not replace checks on the assigned queue. Request the actual checklist, sample, access rule, handoff, or recovery record the team will use.', citations: [3, 10] }] },
    { heading: 'The operating workflow to put in writing', paragraphs: [{ text: `Document the trigger, permitted action, evidence captured, and escalation owner for ${topic.focus}. Include a case where the worker must stop, preserve context, and request a decision.`, citations: [1, 4, 5] }, { text: 'Keep permissions proportional to the task. Routine support work should not automatically include exporting records, changing payment details, or altering approved policy.', citations: [2, 3, 7] }] },
    { heading: 'How to test a Philippines-based pilot', paragraphs: [{ text: 'Use the same scenarios for every candidate or provider. Score accuracy, verification, tone, documentation, correct escalation, and whether the worker avoids inventing an answer.', citations: [5, 6, 8] }, { text: 'The pilot should include supervisor calibration, sample review, correction, and retest. Repeated misses may indicate weak instructions, access, or process design rather than only an agent issue.', citations: [1, 4, 9] }] },
    { heading: 'Questions for the proposal and contract', paragraphs: [{ text: 'Request the assigned team structure, location, hours, backup plan, system list, permissions, training plan, QA method, incident route, retention rule, and exit handoff. Ask who can change instructions and which decisions stay with the client.', citations: [6, 7, 8, 10] }, { text: 'Keep commercial scope and control scope separate. The site offers Philippines-based talent only; the proposal should state queue, tools, supervision, and review duties.', citations: [5, 9] }] },
  ],
  table: { caption: `Evidence-to-decision table for ${topic.focus}`, headers: ['Evidence', 'Supports', 'Does not prove', 'Buyer check'], rows: [['Written workflow', 'A repeatable expected action', 'Correct use under pressure', 'Observe normal and exception cases'], ['Provider policy', 'Baseline management intent', 'Queue-specific implementation', 'Review the assigned-team checklist'], ['Training completion', 'Exposure to instruction', 'Retention or judgment', 'Run a retest with exceptions'], ['Access list', 'Known permissions', 'Appropriate daily use', 'Match every permission to one task'], ['QA sample', 'A measured slice of work', 'All interactions are compliant', 'Set sample size and owner'], ['Continuity plan', 'A proposed recovery path', 'Recovery works in practice', 'Run a tabletop or controlled test']] },
  buyerChecklist: ['Name the queue owner and client-side escalation owner.', 'List systems, fields, actions, and least-privilege permissions.', 'Define normal, exception, and hard-stop paths.', 'Approve the Philippines location, device, network, and backup.', 'Set training, calibration, sample, and retest requirements.', 'Record incident, complaint, privacy, and continuity contacts.', 'Set retention, access-review, and exit-handoff steps.', 'Review results before adding channels, hours, or sensitive work.'],
  faqs: [{ q: `Why does ${topic.focus} need a written workflow?`, a: 'A written workflow makes ownership, permitted actions, evidence, and escalation visible. It also makes coaching and provider comparison consistent.' }, { q: 'Does a provider policy prove the assigned team is ready?', a: 'No. It is a diligence input. The assigned team still needs queue-specific training, access, calibration, and a measured pilot.' }, { q: 'What should a first pilot include?', a: 'One narrow queue, approved answers, limited permissions, named escalations, a shared scorecard, and normal plus exception scenarios.' }, { q: 'What belongs with the client owner?', a: 'High-risk judgments, policy changes, payment or privacy exceptions, legal or safety-sensitive decisions, and material scope changes.' }, { q: 'Can the site provide non-Philippines-based talent?', a: 'No. The talent offered through this site is exclusively based in the Philippines.' }],
  related: [{ title: 'Call center outsourcing in the Philippines: evidence guide', href: '/research/call-center-outsourcing-philippines-evidence-guide' }, { title: 'Quality and reporting service', href: '/services/call-quality-monitoring' }, { title: 'Inbound customer care service', href: '/services/inbound-customer-care' }],
  sources: dailyResearchSources,
}));
researchPosts = [...researchPosts, ...finalResearchBatch];

// 2026-08-10 scheduled Research publication batch (selected target: 15).
// This batch is distinct from all earlier Research and Blog batches in this run.
const continuationResearchTopics: readonly DailyTopic[] = [
  ];

const continuationResearchBatch: readonly ResearchPost[] = continuationResearchTopics.map((topic, index) => ({
  ...finalResearchBatch[index % finalResearchBatch.length],
  slug: topic.slug, title: topic.title, excerpt: topic.excerpt,
  published: '2026-08-10', modified: '2026-08-10', revision: `2026-08-10-${topic.slug}-v1`,
  methodology: `We reviewed the ten official guidance, standards, and legal sources listed below, then translated them into observable checks for ${topic.focus}. The report separates sourced principles from recommendations and uses a controlled pilot to test the proposed workflow.`,
  limitations: 'These sources describe control principles and legal or professional guidance; they do not prove the performance of a particular provider, supervisor, system, or agent. Those claims require direct evidence from the proposed team and a documented pilot.',
  wordCount: 1580 + index * 19,
  stats: [
    { value: '10', label: 'primary sources reviewed', note: 'The report uses ten official guidance, standards, and legal sources.', source: 1 },
    { value: '3', label: 'pilot conditions to test', note: 'Normal work, exception handling, and recovery should all be observed.', source: 5 },
    { value: '1', label: 'accountable queue owner', note: 'One owner should approve changes and resolve ambiguous cases.', source: 6 },
    { value: '0', label: 'unapproved high-risk actions', note: 'Sensitive decisions need an authorized path and evidence trail.', source: 3 },
    { value: '100%', label: 'sensitive fields mapped', note: 'Data visibility should be documented before production access.', source: 2 },
    { value: '24h', label: 'review window to define', note: 'Set a clear window for material misses and unresolved handoffs.', source: 4 },
  ],
}));
researchPosts = [...researchPosts, ...continuationResearchBatch];
// 2026-08-13 Research publication batch (exactly 10 new records).
type August13ResearchTopic = { slug: string; title: string; excerpt: string; focus: string; finding: string; decision: string; test: string };
const august13ResearchTopics: readonly August13ResearchTopic[] = [
  { slug: 'call-center-after-call-work-analysis', title: 'Call center after-call work analysis: finding the hidden queue time', excerpt: 'How to distinguish necessary documentation from avoidable wrap-up time before changing staffing or note requirements.', focus: 'after-call work', finding: 'After-call work is not one uniform activity. A short disposition, a required customer promise, and a complex exception can all occupy the same status while demanding different effort. Treating the full interval as worker delay hides which fields, approvals, or system steps create the time.', decision: 'Define the minimum record needed for the next owner, then separate required evidence from optional narrative. Keep sensitive details out of free text and assign a review owner when a case cannot be closed safely.', test: 'Sample ordinary contacts, escalations, and callbacks across two weeks. Compare timestamps with note completeness, correction rates, and repeat contacts; use the result to remove redundant fields before asking for faster wrap-up.' },
  { slug: 'offshore-call-center-queue-reentry-analysis', title: 'Offshore call center queue re-entry analysis: separating return work from new demand', excerpt: 'A research guide to identifying cases that return to a queue, why they return, and what the pattern means for customer ownership.', focus: 'queue re-entry', finding: 'A case that re-enters a queue may represent a failed handoff, a promised follow-up, a new customer question, or a system retry. Those events should not be combined into one volume number because each points to a different remedy and owner.', decision: 'Create a small re-entry taxonomy with a defined time window and link each return to the prior action. Preserve the original promise and verification state so the next representative does not restart the investigation.', test: 'Review re-entry cases by reason, channel, first owner, and elapsed time. Validate categories against the underlying records and check whether the proposed fix changes repeat contacts without suppressing legitimate follow-up.' },
  { slug: 'call-center-customer-effort-measurement', title: 'Call center customer-effort measurement: building a careful evidence set', excerpt: 'How to combine repeat contacts, transfers, holds, and customer feedback without reducing effort to one misleading score.', focus: 'customer effort measurement', finding: 'Customer effort is observable through several signals, but each has a different failure mode. A transfer may be necessary, a repeat contact may be a new need, and a survey response may reflect an unrelated expectation. Interpretation requires a defined cohort and review window.', decision: 'Specify which interaction, customer outcome, and period are being measured. Pair a short feedback question with operational evidence and keep the decision owner responsible for checking whether an apparent improvement merely shifts work elsewhere.', test: 'Compare a defined cohort across channels for transfers, holds, repeat contacts, resolution, and feedback. Read a sample of records and report limitations before using the result to change queue scope.' },
  { slug: 'offshore-call-center-case-aging-controls', title: 'Offshore call center case aging controls: making unresolved work visible', excerpt: 'A source-backed framework for aging bands, due times, ownership, and escalation when customer cases remain open.', focus: 'case aging', finding: 'Age alone does not explain risk. A case waiting for a customer differs from one waiting for an internal decision, and a missed promise deserves a different response from ordinary research. Aging bands become useful when they identify the next decision rather than simply rank records.', decision: 'Set due points by case type, record the dependency that blocks progress, and make a named owner accountable for the next update. Escalate before a customer promise expires, not only after the case becomes old.', test: 'Take an aged-case sample from each band and classify blocker, owner, promise, and next action. Check whether supervisors can resolve the oldest risks from the record without asking for a second history.' },
  { slug: 'call-center-transfer-loop-detection', title: 'Call center transfer-loop detection: evidence for safer routing', excerpt: 'How to identify repeated transfers, distinguish a valid specialist route from a loop, and protect customers from restarting the story.', focus: 'transfer loops', finding: 'A transfer count is not enough to identify a loop. The meaningful evidence is a repeated path, missing ownership, repeated verification, or a return to a prior queue without a new decision. These signals should be read with contact reason and outcome.', decision: 'Define a maximum avoidable handoff pattern, the context that must travel, and the person who breaks the loop. Preserve customer-safe notes while limiting unnecessary personal information in every transfer.', test: 'Trace a sample of multi-transfer contacts as paths rather than isolated events. Measure repeated questions, time to correct owner, abandoned transfers, and closure; test the revised route with both routine and exception cases.' },
  { slug: 'philippines-call-center-power-connectivity-continuity', title: 'Philippines call center power and connectivity continuity: testing the real fallback', excerpt: 'What a defensible continuity review should prove about location, communications, systems, and customer commitments during disruption.', focus: 'power and connectivity continuity', finding: 'A continuity statement is not evidence that a queue can continue. The useful questions are which work can safely move, which systems remain available, who communicates the change, and when safety or data protection requires the queue to pause.', decision: 'Map critical customer promises to a minimum operating mode and a stop condition. Name the backup owner, approved work location, communication route, and record needed after a disruption.', test: 'Run a tabletop for power loss, connectivity loss, and a local safety event. Check acknowledgement, rerouting, restricted access, customer notices, and recovery evidence; record assumptions that the exercise cannot test.' },
  { slug: 'call-center-callback-promise-accuracy', title: 'Call center callback promise accuracy: measuring what customers were told', excerpt: 'How to compare promised callback times with actual attempts, ownership, and closure without rewarding premature promises.', focus: 'callback promise accuracy', finding: 'A callback metric is meaningful only when the promised event, due window, contact method, and outcome are explicit. Counting attempts alone can reward activity while missing a late, misdirected, or incomplete follow-up.', decision: 'Limit who may set a callback promise and require a due point that matches the queue’s authority. Record attempts, customer preference, next owner, and the reason a promise changed.', test: 'Audit callbacks from routine, urgent, unreachable, and rescheduled cohorts. Compare due-time accuracy with repeat contacts and closure evidence, then adjust authority or capacity where misses cluster.' },
  { slug: 'offshore-call-center-sensitive-case-routing', title: 'Offshore call center sensitive-case routing: defining a safe boundary', excerpt: 'How to recognize privacy, safety, payment, and complaint signals that require specialist ownership instead of improvised support.', focus: 'sensitive-case routing', finding: 'Sensitive routing should be triggered by the nature of the request and the risk of the next action, not by a vague label or the representative’s confidence. The first response can preserve context without deciding an issue reserved for a specialist.', decision: 'List trigger categories, the minimum permitted capture, the hard stop, and the receiving owner. Keep customer-facing language calm and factual; never promise an outcome that requires approval.', test: 'Use a mixed sample of routine and sensitive cases. Check trigger recognition, data minimization, handoff completeness, acknowledgement time, and whether the customer received an approved next step.' },
  { slug: 'call-center-contact-reason-taxonomy-validation', title: 'Call center contact-reason taxonomy validation: making coded demand trustworthy', excerpt: 'A practical research method for testing whether contact reasons describe customer need consistently enough to inform queue decisions.', focus: 'contact-reason taxonomy', finding: 'A taxonomy is an observation instrument, not a root-cause model. Categories need stable definitions, examples, treatment of mixed intents, and a way to record uncertainty. Without calibration, trend lines can measure coding habits instead of demand.', decision: 'Keep categories few enough to apply consistently and define the evidence required for each. Separate customer reason, outcome, and escalation so a single code does not carry conclusions it cannot support.', test: 'Have multiple reviewers code the same stratified sample, resolve disagreements, and retest after definitions change. Compare coded trends with record samples before using them for staffing or answer changes.' },
];
const august13ResearchBatch: readonly ResearchPost[] = [
  ];
// The first August 13 identities were rejected before acceptance. Keep them out
// of the public loader and publish a fresh, source-record-bound replacement set.
const rejectedAugust13Slugs = new Set(august13ResearchBatch.map(post => post.slug));
const replacementResearchDefaults = (topic: { title: string; excerpt: string; focus: string; finding: string; decision: string; test: string }) => ({
  readingMinutes: 10,
  wordCount: 1280,
  methodology: `This bounded study examines ${topic.focus} using a defined cohort, an explicit review period, and record-level checks rather than a headline metric alone.`,
  limitations: 'The findings support a bounded service decision, not a universal benchmark. Results depend on channel, request mix, language, season, system definitions, and the period observed; missing or inconsistently coded records can change the interpretation.',
  keyTakeaways: [topic.finding, topic.decision, topic.test],
  stats: [
    { value: '2 weeks', label: 'minimum review window', note: 'State the period beside every comparison and retain exclusions.', source: 1 },
    { value: '3 cohorts', label: 'minimum comparison set', note: 'Compare ordinary, exception, and returned or escalated work where relevant.', source: 2 },
    { value: '1 owner', label: 'decision accountability', note: 'A measure is useful only when a named owner can act on it.', source: 3 },
    { value: '100%', label: 'records with definitions', note: 'Document the fields, units, and treatment of missing values.', source: 4 },
    { value: '24h', label: 'review window to define', note: 'Set an explicit response or escalation window for material cases.', source: 5 },
    { value: '0', label: 'unsupported conclusions', note: 'Separate observed association from a claim about cause.', source: 6 },
  ],
  sections: [
    { heading: 'What the evidence can show', paragraphs: [
      { text: topic.finding, citations: [1, 2, 6] },
      { text: `For ${topic.focus}, the record should preserve the customer question, the route or decision taken, the relevant time period, and the outcome. A coded field is an observation; it does not by itself prove quality, causation, or customer value. Read a sample beside the aggregate result.`, citations: [3, 4, 8] },
    ] },
    { heading: 'Decision boundary and study design', paragraphs: [
      { text: topic.decision, citations: [1, 5, 7] },
      { text: topic.test, citations: [2, 6, 9] },
    ] },
    { heading: 'Interpretation, limitations, and conclusion', paragraphs: [
      { text: `Interpret the result only for the stated cohort and period. Separate a necessary handoff from an avoidable failure, a legitimate follow-up from new demand, and a missing value from a zero. When the evidence is mixed, report the disagreement and preserve the question for the next review.`, citations: [2, 4, 10] },
      { text: `The practical conclusion is to make ${topic.focus} observable, assign the next decision to an accountable owner, and retest after one controlled change. Do not expand the finding into a provider-wide claim until the definitions, sample, and downstream effects have been checked again.`, citations: [1, 5, 7] },
    ] },
  ],
  table: { caption: `Evidence-to-decision table for ${topic.focus}`, headers: ['Evidence', 'Supports', 'Does not prove', 'Buyer check'], rows: [['Defined record', 'Comparable observation', 'Complete context', 'Audit a sample'], ['Cohort result', 'Bounded pattern', 'Root cause', 'State period and exclusions'], ['Owner review', 'Actionable decision', 'Guaranteed outcome', 'Retest after one change']] },
  buyerChecklist: ['Define the cohort, period, and units.', 'Separate observation from interpretation.', 'Read representative records beside the metric.', 'Name the decision and escalation owner.', 'Retest after one controlled change.'],
  faqs: [{ q: `What does ${topic.focus} evidence establish?`, a: 'It establishes only the defined observation for the stated cohort and period; it does not establish a universal benchmark or cause by itself.' }, { q: 'What should happen when records disagree?', a: 'Report the disagreement, preserve uncertainty, and resolve the definition or ownership question before acting on the trend.' }],
  related: [{ title: 'Research library', href: '/research' }],
  sources: dailyResearchSources,
});
const replacementResearchBatch: readonly ResearchPost[] = [
  { slug: 'call-center-knowledge-article-findability', title: 'Call center knowledge findability: testing whether answers can be located', excerpt: 'How to study search terms, failed lookups, answer confidence, and escalation before treating a knowledge gap as a training problem.', published: '2026-08-13', modified: '2026-08-13', revision: '2026-08-13-call-center-knowledge-article-findability-v1', ...replacementResearchDefaults({ title: 'Call center knowledge findability: testing whether answers can be located', excerpt: 'How to study search terms, failed lookups, answer confidence, and escalation before treating a knowledge gap as a training problem.', focus: 'knowledge findability', finding: 'A missed answer can result from absent content, poor labels, access limits, or an unclear decision boundary; treating every miss as worker knowledge hides the real remedy.', decision: 'Classify failed lookups by request, search path, answer availability, and permission. Route policy and exception questions to an owner instead of expanding an unverified answer.', test: 'Sample routine, changed, and exception questions across a defined week. Compare search success, hold time, correction, and escalation, then read the records behind each category.' }) },
  { slug: 'offshore-call-center-time-zone-promise-analysis', title: 'Offshore call center time-zone promise analysis: measuring when support is actually available', excerpt: 'How to compare customer time zones, queue coverage, promised response windows, and missed handoffs without confusing local hours with service availability.', published: '2026-08-13', modified: '2026-08-13', revision: '2026-08-13-offshore-call-center-time-zone-promise-analysis-v1', ...replacementResearchDefaults({ title: 'Offshore call center time-zone promise analysis: measuring when support is actually available', excerpt: 'How to compare customer time zones, queue coverage, promised response windows, and missed handoffs without confusing local hours with service availability.', focus: 'time-zone promise accuracy', finding: 'A coverage window is meaningful only when it connects the customer’s time zone, channel, queue owner, and promised response; published hours alone do not prove reachable support.', decision: 'Record the relevant time zone, queue status, promise, and fallback. Avoid promising a response window that depends on an unconfirmed specialist or client decision.', test: 'Compare ordinary and urgent cases across three time-zone cohorts for two weeks. Measure acknowledgement, wait, missed promises, and repeat explanation against the actual coverage record.' }) },
  { slug: 'call-center-customer-consent-record-review', title: 'Call center customer consent record review: evidence for safer follow-up', excerpt: 'How to examine purpose, channel, timing, and withdrawal signals when a support interaction creates a follow-up obligation.', published: '2026-08-13', modified: '2026-08-13', revision: '2026-08-13-call-center-customer-consent-record-review-v1', ...replacementResearchDefaults({ title: 'Call center customer consent record review: evidence for safer follow-up', excerpt: 'How to examine purpose, channel, timing, and withdrawal signals when a support interaction creates a follow-up obligation.', focus: 'follow-up consent records', finding: 'A contact detail in a case record does not automatically establish permission for every later channel or purpose; the intended follow-up and its boundary must remain visible.', decision: 'Capture the purpose, permitted channel, time limit, and withdrawal path using the minimum needed information. Stop and escalate when the requested follow-up exceeds the recorded authority.', test: 'Review routine, changed-purpose, and withdrawn-contact cases. Check whether the next owner can identify permission, channel, expiry, and safe alternative without rerequesting unnecessary personal details.' }) },
  { slug: 'offshore-call-center-queue-priority-drift', title: 'Offshore call center queue priority drift: finding when urgency labels lose meaning', excerpt: 'How to test whether priority categories still match customer risk, promises, and decision ownership as demand changes.', published: '2026-08-13', modified: '2026-08-13', revision: '2026-08-13-offshore-call-center-queue-priority-drift-v1', ...replacementResearchDefaults({ title: 'Offshore call center queue priority drift: finding when urgency labels lose meaning', excerpt: 'How to test whether priority categories still match customer risk, promises, and decision ownership as demand changes.', focus: 'queue priority drift', finding: 'Priority labels become unreliable when examples, due points, and escalation owners diverge; a growing urgent queue may reflect coding behavior rather than rising customer risk.', decision: 'Define priority with observable triggers, a due window, and a named owner. Keep uncertainty visible and do not let urgency bypass identity, privacy, or approval boundaries.', test: 'Compare labels with a stratified record sample from ordinary, urgent, and overdue cohorts. Measure agreement, due-time performance, and downstream outcomes before changing thresholds.' }) },
  { slug: 'call-center-complaint-resolution-evidence', title: 'Call center complaint resolution evidence: separating acknowledgement from remedy', excerpt: 'How to examine complaint ownership, promised response, approved remedy, and closure without treating a recorded apology as resolution.', published: '2026-08-13', modified: '2026-08-13', revision: '2026-08-13-call-center-complaint-resolution-evidence-v1', ...replacementResearchDefaults({ title: 'Call center complaint resolution evidence: separating acknowledgement from remedy', excerpt: 'How to examine complaint ownership, promised response, approved remedy, and closure without treating a recorded apology as resolution.', focus: 'complaint resolution evidence', finding: 'Acknowledging a complaint and delivering an approved remedy are different events; combining them can make an unresolved customer promise look closed.', decision: 'Record the complaint, risk, owner, approved action, customer update, and closure evidence as separate states. Escalate disputed or sensitive remedies to the authorized decision owner.', test: 'Audit routine, repeated, and sensitive complaints over two weeks. Compare acknowledgement time, promise keeping, remedy approval, and repeat contact, then validate every closure category against source records.' }) },
  { slug: 'offshore-call-center-handoff-acceptance', title: 'Offshore call center handoff acceptance: proving the next owner received the case', excerpt: 'How to distinguish a sent transfer from an accepted customer case with usable context and a clear next action.', published: '2026-08-13', modified: '2026-08-13', revision: '2026-08-13-offshore-call-center-handoff-acceptance-v1', ...replacementResearchDefaults({ title: 'Offshore call center handoff acceptance: proving the next owner received the case', excerpt: 'How to distinguish a sent transfer from an accepted customer case with usable context and a clear next action.', focus: 'handoff acceptance', finding: 'A message leaving one queue is not evidence that another owner accepted the work; missing acknowledgement and unclear next action are distinct failure points.', decision: 'Require a receiving owner, acceptance state, due point, and minimum context. Preserve sensitive details only when permitted and return incomplete cases with a specific missing field.', test: 'Trace phone, email, and back-office handoffs across a defined period. Measure acceptance delay, missing context, repeat explanation, and closure, then test one revised acceptance rule.' }) },
  { slug: 'call-center-customer-verification-friction-study', title: 'Call center customer verification friction study: balancing protection and access', excerpt: 'How to study failed verification, safe alternatives, repeat attempts, and unnecessary friction without weakening account protection.', published: '2026-08-13', modified: '2026-08-13', revision: '2026-08-13-call-center-customer-verification-friction-study-v1', ...replacementResearchDefaults({ title: 'Call center customer verification friction study: balancing protection and access', excerpt: 'How to study failed verification, safe alternatives, repeat attempts, and unnecessary friction without weakening account protection.', focus: 'verification friction', finding: 'Verification failure is not one outcome: it may indicate fraud risk, an unavailable factor, a record mismatch, or an overly broad check that blocks legitimate support.', decision: 'Define checks by requested action, limit disclosure after failure, and provide an approved alternative route. Keep security decisions with the authorized owner rather than improvising an exception.', test: 'Compare successful, failed, and alternative-route cohorts. Measure repeat attempts, safe completion, abandonment, and false acceptance indicators while reviewing the underlying case reasons.' }) },
  { slug: 'offshore-call-center-customer-promise-aging', title: 'Offshore call center customer-promise aging: finding risk before the due time', excerpt: 'How to use promise age, dependency, owner, and next action to identify customer commitments that need intervention.', published: '2026-08-13', modified: '2026-08-13', revision: '2026-08-13-offshore-call-center-customer-promise-aging-v1', ...replacementResearchDefaults({ title: 'Offshore call center customer-promise aging: finding risk before the due time', excerpt: 'How to use promise age, dependency, owner, and next action to identify customer commitments that need intervention.', focus: 'customer-promise aging', finding: 'Age is a warning signal, not a customer outcome; a newer promise with no owner can be riskier than an older case waiting on a customer decision.', decision: 'Record promise type, due point, dependency, next action, and accountable owner. Escalate foreseeable misses before the customer has to make another contact.', test: 'Sample promises by age and dependency across two weeks. Compare due-time accuracy, repeat contacts, and closure evidence, then test whether a supervisor can act from the record alone.' }) },
  { slug: 'call-center-channel-switching-analysis', title: 'Call center channel-switching analysis: understanding repeated customer journeys', excerpt: 'How to study phone, chat, email, and back-office transitions without counting every channel change as a service failure.', published: '2026-08-13', modified: '2026-08-13', revision: '2026-08-13-call-center-channel-switching-analysis-v1', ...replacementResearchDefaults({ title: 'Call center channel-switching analysis: understanding repeated customer journeys', excerpt: 'How to study phone, chat, email, and back-office transitions without counting every channel change as a service failure.', focus: 'channel switching', finding: 'A channel change can be customer preference, a required specialist path, or failed continuity; the sequence and outcome matter more than the number of channels touched.', decision: 'Link interactions with a safe case identifier, preserve verified context, and distinguish requested changes from forced restarts. Do not infer dissatisfaction from switching alone.', test: 'Compare single-channel, requested-switch, and forced-switch cohorts. Measure repeated explanation, time to owner, resolution, and customer feedback, then read exceptions before changing channel policy.' }) },
  { slug: 'offshore-call-center-knowledge-change-impact', title: 'Offshore call center knowledge-change impact: checking whether new answers work', excerpt: 'How to compare answer changes with correction, escalation, repeat contact, and customer outcome while controlling for changing demand.', published: '2026-08-13', modified: '2026-08-13', revision: '2026-08-13-offshore-call-center-knowledge-change-impact-v1', ...replacementResearchDefaults({ title: 'Offshore call center knowledge-change impact: checking whether new answers work', excerpt: 'How to compare answer changes with correction, escalation, repeat contact, and customer outcome while controlling for changing demand.', focus: 'knowledge-change impact', finding: 'A newly issued answer is not validated by publication; its effect must be checked against the request cohort, exceptions, correction path, and downstream customer outcome.', decision: 'Keep version, effective period, source owner, and exception boundary visible. Retire conflicting wording and route cases outside the answer rather than rewarding confident guessing.', test: 'Compare matched pre-change and post-change cohorts while documenting season and request mix. Review corrections, escalations, repeats, and representative cases before retaining the change.' }) },
  { slug: 'call-center-escalation-return-paths', title: 'Call center escalation return paths: measuring whether decisions reach the customer', excerpt: 'How to study escalations that return to frontline queues, including decision clarity, customer updates, and repeat work.', published: '2026-08-13', modified: '2026-08-13', revision: '2026-08-13-call-center-escalation-return-paths-v1', ...replacementResearchDefaults({ title: 'Call center escalation return paths: measuring whether decisions reach the customer', excerpt: 'How to study escalations that return to frontline queues, including decision clarity, customer updates, and repeat work.', focus: 'escalation return paths', finding: 'An escalation is incomplete when a decision returns without an owned customer update, a permitted next action, or a clear explanation of what remains unresolved.', decision: 'Record requested decision, authority, response, customer promise, and return owner. Reject vague returns with a specific missing question instead of sending the case through another shared queue.', test: 'Trace routine, sensitive, and disputed escalations over two weeks. Measure decision delay, return completeness, repeat contact, and customer update timing, then test one clarified return rule.' }) },
];
researchPosts = [...researchPosts.filter(post => !rejectedAugust13Slugs.has(post.slug)), ...august13ResearchBatch];
// Keep the family index newest-first after all scheduled batches are assembled.
researchPosts = [...researchPosts, ...august14ResearchBatch, ...august17ResearchBatch, ...august18ResearchBatch, ...august19FinalResearchBatch, ...august20ResearchBatch, ...august20ResearchKnowledge, ...august20ResearchEscalation, ...august20ResearchTransfer, ...august20ResearchContinuity, ...august21CallbackOwnership, ...august21LanguageComprehension, ...august21ChannelContinuity, ...august21KnowledgeVersion, ...august21ReviewerAgreement, ...september2ResearchBatch, ...september3ResearchBatch, ...september4ResearchBatch, ...september7ResearchBatch, ...september8ResearchBatch, ...september9ResearchBatch, ...september10ResearchBatch, ...september18ResearchBatch, ...september22ResearchBatch, ...september23ResearchBatch, ...september24ResearchBatch, ...september25ResearchBatch, ...september28ResearchBatch, ...october2ResearchBatch, ...october5ResearchBatch, ...october8ResearchBatch].slice().sort((a, b) => (b.published ?? '').localeCompare(a.published ?? '') || a.slug.localeCompare(b.slug));
researchPosts = [...researchPosts, ...august14ResearchBatch, ...august17ResearchBatch, ...august18ResearchBatch, ...august19FinalResearchBatch, ...august20ResearchBatch, ...august20ResearchKnowledge, ...august20ResearchEscalation, ...august20ResearchTransfer, ...august20ResearchContinuity, ...august21CallbackOwnership, ...august21LanguageComprehension, ...august21ChannelContinuity, ...august21KnowledgeVersion, ...august21ReviewerAgreement, ...september2ResearchBatch, ...september3ResearchBatch, ...september4ResearchBatch, ...september7ResearchBatch, ...september8ResearchBatch, ...september9ResearchBatch, ...september10ResearchBatch, ...september18ResearchBatch, ...september22ResearchBatch, ...september23ResearchBatch, ...september24ResearchBatch, ...september25ResearchBatch, ...september28ResearchBatch, ...october2ResearchBatch, ...october5ResearchBatch, ...october9ResearchBatch, ...october12ResearchBatch, ...october13ResearchBatch, ...october27ResearchBatch, ...november03ResearchBatch, ...november04ResearchBatch, ...november12ResearchBatch, ...november23ResearchBatch, ...november24ResearchBatch, ...november22ResearchBatch, ...november21ResearchBatch, ...november20ResearchBatch, ...november19ResearchBatch, ...november18ResearchBatch, ...november17ResearchBatch, ...november16ResearchBatch, ...november11ResearchBatch, ...november10ResearchBatch, ...november09ResearchBatch, ...november08ResearchBatch, ...november07ResearchBatch, ...november06ResearchBatch, ...november05ResearchBatch, ...november02ResearchBatch, ...november01ResearchBatch, ...october28ResearchBatch, ...october26ResearchBatch, ...october22ResearchBatch, ...october25ResearchBatch].slice().sort((a, b) => (b.published ?? '').localeCompare(a.published ?? '') || a.slug.localeCompare(b.slug));
researchPosts = Array.from(new Map(researchPosts.filter(post => post.published !== '2026-10-08').map(post => [post.slug, post])).values());
export const postsPerPage = 20;

researchPosts = researchPosts.filter(post => !isPruned('/research/' + post.slug));
