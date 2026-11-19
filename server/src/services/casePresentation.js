export function serializePublicCase(doc, progress) {
  const c=doc.toObject?doc.toObject():doc;
  const result={_id:c._id,title:c.title,summary:c.summary,difficulty:c.difficulty,caseType:c.caseType,status:c.status,incident:c.incident,suspects:c.suspects,timeline:c.timeline,evidence:c.evidence,clues:c.clues,createdAt:c.createdAt};
  if(progress) result.progress={viewedEvidenceIds:progress.viewedEvidenceIds,selectedSuspectId:progress.selectedSuspectId,notes:progress.notes,status:progress.status};
  if(c.accusation){result.accusation={suspectId:c.accusation.suspectId,suspectName:c.accusation.suspectName,reasoning:c.accusation.reasoning};result.verdict=c.accusation.verdict;}
  return result;
}

export function makeVerdict(selectedSuspectId, solution, suspects, evidence) {
  const culprit=suspects.find(s=>s.id===solution.culpritId);
  if(!culprit) throw new Error('Canonical culprit is missing from the case.');
  return {correct:selectedSuspectId===solution.culpritId,culpritId:solution.culpritId,culpritName:culprit.name,motive:solution.motive,method:solution.method,keyEvidence:solution.keyEvidenceIds.map(id=>evidence.find(item=>item.id===id)?.title).filter(Boolean),explanation:solution.explanation,timelineExplanation:solution.timelineExplanation};
}
