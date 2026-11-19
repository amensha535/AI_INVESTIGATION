import { z } from 'zod';
const id=z.string().min(1).max(80);const string=z.string().min(1).max(4000);
const suspect=z.object({id,name:string,role:string,background:string,motive:string,alibi:string,statement:string,evidenceIds:z.array(id)});
const evidence=z.object({id,type:z.enum(['chat','cctv','image','witness_statement','incident_report','timeline','document','other']),title:string,description:string,content:z.unknown().refine(value=>{try{return JSON.stringify(value).length<=12000}catch{return false}},'Evidence content is too large or invalid'),timestamp:z.string().max(100).optional(),relatedSuspectIds:z.array(id).max(6).default([]),clueIds:z.array(id).max(30).default([]),reliability:z.string().max(1000).optional(),media:z.unknown().optional()}).superRefine((item,ctx)=>{
  const chat=z.object({messages:z.array(z.object({sender:z.string().min(1).max(100),time:z.string().min(1).max(100),text:z.string().min(1).max(1000)})).min(1).max(40)});
  const cctv=z.object({location:z.string().min(1).max(200),timeRange:z.string().min(1).max(100),observations:z.array(z.string().min(1).max(1000)).min(1).max(25)});
  const visual=z.object({caption:z.string().min(1).max(1000),context:z.string().max(2000).optional()});
  const textContent=z.union([z.string().min(1).max(4000),z.object({text:z.string().min(1).max(4000)})]);
  const schema=item.type==='chat'?chat:item.type==='cctv'?cctv:item.type==='image'?visual:textContent;
  const parsed=schema.safeParse(item.content);
  if(!parsed.success)ctx.addIssue({code:z.ZodIssueCode.custom,message:`Evidence content does not match the ${item.type} format`,path:['content']});
});
const timeline=z.object({time:string,title:string.optional(),description:string.optional(),event:string.optional()}).refine(v=>v.description||v.event,'Timeline event needs a description');
const clue=z.object({id,title:string,description:string,evidenceIds:z.array(id).min(1).max(12),relatedSuspectIds:z.array(id).max(6).default([])});
export const generatedCase=z.object({title:string,summary:string,incident:z.object({type:string,description:string}),suspects:z.array(suspect).min(3).max(6),evidence:z.array(evidence).min(4).max(12),clues:z.array(clue).min(1).max(30),timeline:z.array(timeline).min(3),solution:z.object({culpritId:id,motive:string,method:string,keyEvidenceIds:z.array(id).min(1),explanation:string,timelineExplanation:string})});
export const createRequest=z.object({scenario:z.string().trim().min(30).max(3000),title:z.string().trim().max(80).optional(),difficulty:z.enum(['easy','medium','hard']).default('medium'),caseType:z.enum(['theft','disappearance','betrayal','blackmail','suspicious_incident','ai_decides']).default('ai_decides'),suspectCount:z.coerce.number().int().min(3).max(6).default(4),evidenceIntensity:z.enum(['standard','detailed']).default('standard')});
export const accusationRequest=z.object({suspectId:id,reasoning:z.string().max(4000).optional()});
