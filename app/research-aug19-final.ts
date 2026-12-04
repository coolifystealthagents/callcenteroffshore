import type {ResearchPost} from './fleet-data';

const sources:ResearchPost['sources']=[
 {name:'NIST Cybersecurity Framework 2.0',url:'https://www.nist.gov/cyberframework',note:'Risk-management guidance for identifying, protecting, detecting, responding, and recovering.',kind:'Global comparison'},
 {name:'NIST Privacy Framework',url:'https://www.nist.gov/privacy-framework',note:'Privacy-risk guidance for purpose, control, communication, and data processing.',kind:'Global comparison'},
 {name:'Philippine Data Privacy Act of 2012',url:'https://privacy.gov.ph/data-privacy-act/',note:'Primary Philippine reference for personal-information processing and accountability.',kind:'Philippines'},
 {name:'FTC Protecting Personal Information',url:'https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business',note:'Official guidance on access, retention, disposal, and service-provider safeguards.',kind:'Global comparison'},
 {name:'ILO Working from home guide',url:'https://www.ilo.org/publications/working-home-guide',note:'International guidance for organizing and governing remote work.',kind:'Global comparison'},
 {name:'Philippine Telecommuting Act',url:'https://lawphil.net/statutes/repacts/ra2018/ra_11165_2018.html',note:'Primary Philippine legal text concerning private-sector telecommuting.',kind:'Philippines'}
];

type Draft={slug:string;title:string;excerpt:string;focus:string;finding:string;heads:string[];paras:string[][]};
const drafts:Draft[]=[
 ];

const related=[{title:'Research library',href:'/research'},{title:'Inbound customer care service',href:'/services/inbound-customer-care'}];
export const august19FinalResearchBatch:readonly ResearchPost[]=drafts.map((draft)=>{
 const sections=draft.heads.map((heading,index)=>({heading,paragraphs:draft.paras[index].map((text,paragraphIndex)=>({text,citations:paragraphIndex===0?[1,2,3]:[2,3,4]}))}));
 const body=draft.paras.flat().join(' ');
 return {slug:draft.slug,title:draft.title,excerpt:draft.excerpt,published:'2026-08-19',modified:'2026-08-19',revision:`2026-08-19-${draft.slug}-v1`,readingMinutes:10,wordCount:body.split(/\s+/).length,methodology:`This bounded study examines ${draft.focus} through defined customer-support scenarios, record-level cohort comparison, and source-backed control principles. It distinguishes observed facts from analysis, identifies the authorized decision owner, and does not treat general guidance as proof about one provider.`,limitations:'The findings apply only to the stated queue, channel, request mix, systems, period, and review method. They cannot establish a universal benchmark, legal sufficiency, future performance, or causation. Missing or stale records can change interpretation; qualified owners review high-risk questions.',keyTakeaways:[draft.finding,'Test ordinary and boundary cases with a named decision owner.','Keep uncertainty and minimum necessary customer context visible.'],stats:[],sections,table:{caption:`Evidence boundary table for ${draft.focus}`,headers:['Evidence','Supports','Does not prove','Next question'],rows:[['Defined record','Comparable observation','Complete context','What is the stop condition?'],['Boundary case','Role and control test','Future performance','Who owns the exception?'],['Outcome trace','Bounded signal','Root cause','What should be retested?']]},buyerChecklist:[],faqs:[{q:`What does this ${draft.focus} study establish?`,a:'Only the bounded evidence question for the stated queue and period; it does not establish a universal benchmark or provider result.'},{q:'What should happen when evidence is missing?',a:'Keep the gap visible, narrow the promise, assign an owner, or test the missing condition.'},{q:'Who makes restricted decisions?',a:'The authorized client, manager, or specialist owner; representatives document approved next steps and escalate uncertainty.'}],related,sources};
});
