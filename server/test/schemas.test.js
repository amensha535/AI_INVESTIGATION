import test from 'node:test';
import assert from 'node:assert/strict';
import { accusationRequest, createRequest, generatedCase } from '../src/schemas/case.js';
import { validateReferences } from '../src/services/caseValidation.js';
import { makeVerdict, serializePublicCase } from '../src/services/casePresentation.js';
import { asyncRoute } from '../src/middleware/errors.js';

test('case creation validates the requested scenario and bounded settings',()=>{
  assert.equal(createRequest.safeParse({scenario:'A small ruby disappeared during a private dinner at the old hotel.',difficulty:'hard',suspectCount:6}).success,true);
  assert.equal(createRequest.safeParse({scenario:'too short',suspectCount:9}).success,false);
});

test('accusations require a suspect id and constrain optional reasoning',()=>{
  assert.equal(accusationRequest.safeParse({suspectId:'suspect_1'}).success,true);
  assert.equal(accusationRequest.safeParse({suspectId:'suspect_1',reasoning:'x'.repeat(4001)}).success,false);
});

test('public case serialization hides internal solution fields until an accusation exists',()=>{
  const doc={_id:'case-1',title:'The Quiet Gallery',summary:'A painting disappeared.',difficulty:'easy',caseType:'theft',status:'ready',solutionRef:'secret-ref',ownerSessionId:'private-session',suspects:[],timeline:[],evidence:[]};
  const before=serializePublicCase(doc);
  assert.equal('solutionRef' in before,false);
  assert.equal('ownerSessionId' in before,false);
  assert.equal('verdict' in before,false);
  const after=serializePublicCase({...doc,accusation:{suspectId:'s1',suspectName:'Ari Vale',verdict:{culpritId:'s1'}}});
  assert.equal(after.verdict.culpritId,'s1');
});

test('verdict comparison is deterministic and returns only referenced evidence titles',()=>{
  const solution={culpritId:'s1',motive:'Restore a family claim.',method:'Used the service corridor.',keyEvidenceIds:['e1','missing'],explanation:'A log disproves the alibi.',timelineExplanation:'The corridor was used before closing.'};
  const suspects=[{id:'s1',name:'Ari Vale'},{id:'s2',name:'Mina Hart'}];
  const evidence=[{id:'e1',title:'Guard log'}];
  assert.equal(makeVerdict('s1',solution,suspects,evidence).correct,true);
  const wrong=makeVerdict('s2',solution,suspects,evidence);
  assert.equal(wrong.correct,false);
  assert.deepEqual(wrong.keyEvidence,['Guard log']);
});

test('async route failures reach centralized Express error handling',async()=>{
  const expected=new Error('route failed');
  let forwarded;
  const handler=asyncRoute(async()=>{throw expected;});
  handler({}, {}, error=>{forwarded=error;});
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(forwarded,expected);
});

test('generated case schema requires a private solution and evidence-backed culprit',()=>{
  const base={title:'The Quiet Gallery',summary:'A painting vanished during a private event.',incident:{type:'theft',description:'A painting disappeared.'},suspects:[{id:'s1',name:'Ari Vale',role:'Curator',background:'Worked at the gallery.',motive:'Wanted the painting.',alibi:'Claims to be in storage.',statement:'I stayed in storage.',evidenceIds:['e1']},{id:'s2',name:'Mina Hart',role:'Guard',background:'Guarded the gallery.',motive:'Needed money.',alibi:'Was at the west door.',statement:'I never left my post.',evidenceIds:['e1']},{id:'s3',name:'Theo North',role:'Guest',background:'Attended the event.',motive:'Had a dispute with the artist.',alibi:'Was in the foyer.',statement:'I saw nothing.',evidenceIds:['e1']}],evidence:['Guard log','Door record','Guest statement','Inventory note'].map((title,i)=>({id:`e${i+1}`,type:'witness_statement',title,description:'A witness account.',content:'The side door opened.',relatedSuspectIds:['s1'],clueIds:i===0?['cl1']:[]})),clues:[{id:'cl1',title:'Door access',description:'The guard log places Ari at the service door.',evidenceIds:['e1'],relatedSuspectIds:['s1']}],timeline:[{time:'8:30 PM',event:'Guests arrive.'},{time:'9:00 PM',event:'The gallery closes.'},{time:'9:15 PM',event:'The alarm sounds.'}],solution:{culpritId:'s1',motive:'Wanted the painting.',method:'Used the service corridor.',keyEvidenceIds:['e1'],explanation:'The log places Ari by the side door.',timelineExplanation:'Ari left storage before the alarm.'}};
  const parsed=generatedCase.safeParse(base);
  assert.equal(parsed.success,true,parsed.success?'':JSON.stringify(parsed.error.issues));
  assert.equal(generatedCase.safeParse({...base,evidence:base.evidence.map((item,index)=>index===0?{...item,type:'chat',content:'not structured messages'}:item)}).success,false);
  assert.equal(validateReferences(base,3,'easy'),base);
  assert.throws(()=>validateReferences(base,3,'medium'),/Evidence count does not match difficulty/);
  assert.throws(()=>validateReferences({...base,evidence:base.evidence.map((item,index)=>index===0?{...item,relatedSuspectIds:[]}:item)},3,'easy'),/Key evidence does not connect to the canonical culprit/);
  assert.throws(()=>validateReferences({...base,solution:{...base.solution,culpritId:'outsider'}},3,'easy'),/Culprit reference missing/);
  assert.throws(()=>validateReferences({...base,suspects:[...base.suspects,base.suspects[0]]},4,'easy'),/Duplicate record IDs/);
  assert.equal(generatedCase.safeParse({...base,solution:undefined}).success,false);
});
