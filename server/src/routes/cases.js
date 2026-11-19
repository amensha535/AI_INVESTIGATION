import { Router } from 'express';
import mongoose from 'mongoose';
import { randomUUID } from 'node:crypto';
import Case from '../models/Case.js';
import CaseSolution from '../models/CaseSolution.js';
import CaseProgress from '../models/CaseProgress.js';
import { accusationRequest, createRequest } from '../schemas/case.js';
import { generateCase } from '../services/caseGeneration.js';
import { makeVerdict, serializePublicCase } from '../services/casePresentation.js';
import { asyncRoute, fail } from '../middleware/errors.js';

const router = Router();
async function owned(id, owner) {
  if (!mongoose.isValidObjectId(id)) throw fail(404,'NOT_FOUND','Case not found.');
  const doc=await Case.findOne({_id:id,ownerSessionId:owner,status:'ready'});
  if (!doc) throw fail(404,'NOT_FOUND','Case not found.');
  return doc;
}

router.post('/', asyncRoute(async (req,res) => {
  const input=createRequest.parse(req.body);
  const count=await Case.countDocuments({ownerSessionId:req.ownerSessionId,createdAt:{$gte:new Date(Date.now()-86400000)}});
  if(count>=10) throw fail(429,'RATE_LIMITED','You have reached the daily case limit.');
  const data=await generateCase(input);
  const doc=await Case.create({title:input.title||data.title,scenario:input.scenario,summary:data.summary,difficulty:input.difficulty,caseType:input.caseType,status:'generating',generationId:randomUUID(),incident:data.incident,suspects:data.suspects,timeline:data.timeline,evidence:data.evidence,clues:data.clues,generationModel:process.env.GEMINI_MODEL,validationStatus:'passed',ownerSessionId:req.ownerSessionId});
  try {
    const solution=await CaseSolution.create({caseId:doc._id,...data.solution});
    doc.solutionRef=solution._id;
    await CaseProgress.create({caseId:doc._id,ownerSessionId:req.ownerSessionId});
    doc.status='ready';
    await doc.save();
  } catch(error) {
    await CaseSolution.deleteOne({caseId:doc._id});
    await CaseProgress.deleteOne({caseId:doc._id,ownerSessionId:req.ownerSessionId});
    await Case.deleteOne({_id:doc._id});
    throw error;
  }
  res.status(201).json(serializePublicCase(doc));
}));

router.get('/history', asyncRoute(async (req,res) => {
  const page=Number(req.query.page||1), limit=20;
  if(!Number.isInteger(page)||page<1||page>1000)throw fail(400,'INVALID_REQUEST','Invalid history page.');
  const docs=await Case.find({ownerSessionId:req.ownerSessionId,status:'ready'}).sort({createdAt:-1,_id:-1}).skip((page-1)*limit).limit(limit+1).lean();
  const hasMore=docs.length>limit;
  res.json({cases:docs.slice(0,limit).map(c=>({_id:c._id,title:c.title,summary:c.summary,difficulty:c.difficulty,status:c.accusation?'completed':'in_progress',createdAt:c.createdAt})),pagination:{page,hasMore}});
}));
router.get('/:caseId/status', asyncRoute(async (req,res) => {
  if(!mongoose.isValidObjectId(req.params.caseId)) throw fail(404,'NOT_FOUND','Case not found.');
  const c=await Case.findOne({_id:req.params.caseId,ownerSessionId:req.ownerSessionId}).select('status');
  if(!c) throw fail(404,'NOT_FOUND','Case not found.');
  res.json({status:c.status});
}));
router.get('/:caseId/evidence/:evidenceId', asyncRoute(async (req,res) => {
  const c=await owned(req.params.caseId,req.ownerSessionId);
  const item=c.evidence.find(e=>e.id===req.params.evidenceId);
  if(!item) throw fail(404,'NOT_FOUND','Evidence not found.');
  res.json({evidence:item});
}));
router.get('/:caseId', asyncRoute(async (req,res) => {
  const c=await owned(req.params.caseId,req.ownerSessionId);
  const progress=await CaseProgress.findOne({caseId:c._id,ownerSessionId:req.ownerSessionId}).lean();
  res.json(serializePublicCase(c,progress));
}));
router.patch('/:caseId/progress', asyncRoute(async (req,res) => {
  const c=await owned(req.params.caseId,req.ownerSessionId);
  if(c.accusation) throw fail(409,'CASE_COMPLETED','Progress cannot be changed after the case is closed.');
  const body=req.body||{}; const allowed=new Set(['viewedEvidenceIds','selectedSuspectId','notes']);
  if(Object.keys(body).length===0) throw fail(400,'INVALID_REQUEST','Provide at least one progress field to update.');
  if(Object.keys(body).some(k=>!allowed.has(k))) throw fail(400,'INVALID_REQUEST','Only investigation progress can be updated.');
  const update={};
  if('viewedEvidenceIds' in body){if(!Array.isArray(body.viewedEvidenceIds)||body.viewedEvidenceIds.some(id=>!c.evidence.some(e=>e.id===id)))throw fail(400,'INVALID_REQUEST','Invalid evidence selection.');update.$addToSet={viewedEvidenceIds:{$each:body.viewedEvidenceIds}};}
  if('selectedSuspectId' in body){if(body.selectedSuspectId!==null&&!c.suspects.some(s=>s.id===body.selectedSuspectId))throw fail(400,'INVALID_REQUEST','Invalid suspect selection.');if(body.selectedSuspectId===null)update.$unset={selectedSuspectId:1};else update.selectedSuspectId=body.selectedSuspectId;}
  if('notes' in body){if(typeof body.notes!=='string'||body.notes.length>4000)throw fail(400,'INVALID_REQUEST','Notes must be 4,000 characters or fewer.');update.notes=body.notes;}
  const progress=await CaseProgress.findOneAndUpdate({caseId:c._id,ownerSessionId:req.ownerSessionId},update,{upsert:true,new:true,setDefaultsOnInsert:true});
  res.json({progress:{viewedEvidenceIds:progress.viewedEvidenceIds,selectedSuspectId:progress.selectedSuspectId,notes:progress.notes}});
}));
router.post('/:caseId/accusation', asyncRoute(async (req,res) => {
  const c=await owned(req.params.caseId,req.ownerSessionId);
  const {suspectId,reasoning}=accusationRequest.parse(req.body);
  const suspect=c.suspects.find(s=>s.id===suspectId);
  if(!suspect)throw fail(400,'INVALID_REQUEST','Select a suspect from this case.');
  if(c.accusation)return res.json({verdict:c.accusation.verdict});
  const solution=await CaseSolution.findOne({caseId:c._id});
  if(!solution)throw fail(500,'SOLUTION_UNAVAILABLE','The case solution could not be loaded.');
  const verdict=makeVerdict(suspectId,solution,c.suspects,c.evidence);
  const saved=await Case.findOneAndUpdate({_id:c._id,ownerSessionId:req.ownerSessionId,accusation:{$exists:false}},{accusation:{suspectId,suspectName:suspect.name,reasoning:reasoning||'',verdict},completedAt:new Date()},{new:true});
  if(!saved){const latest=await Case.findOne({_id:c._id,ownerSessionId:req.ownerSessionId});if(latest?.accusation)return res.json({verdict:latest.accusation.verdict});throw fail(409,'ALREADY_SUBMITTED','An accusation has already been submitted.');}
  await CaseProgress.findOneAndUpdate({caseId:c._id,ownerSessionId:req.ownerSessionId},{status:'completed',completedAt:new Date(),accusation:{suspectId,reasoning:reasoning||''}},{upsert:true});
  res.json({verdict});
}));
export default router;
