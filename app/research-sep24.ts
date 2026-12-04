import type {ResearchPost} from './fleet-data';
import {makeDecisionResearch,type DecisionResearchTopic} from './research-sep22';

const topics:readonly DecisionResearchTopic[]=[
 ];

export const september24ResearchBatch:readonly ResearchPost[]=topics.map(topic=>{
 const post=makeDecisionResearch(topic);
 return {...post,published:'2026-09-24',modified:'2026-09-24',revision:`2026-09-24-${topic.slug}-v1`,sources:post.sources.map(source=>({...source,note:source.note.replaceAll('September 22, 2026','September 24, 2026')})),methodology:post.methodology.replaceAll('September 22, 2026','September 24, 2026')};
});
