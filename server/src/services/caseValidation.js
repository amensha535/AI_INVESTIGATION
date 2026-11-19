export function validateReferences(data, requestedCount, difficulty='medium') {
  if(data.suspects.length!==requestedCount) throw new Error('Suspect count mismatch');
  const evidenceLimits={easy:[4,6],medium:[6,9],hard:[9,12]}[difficulty];
  if(!evidenceLimits||data.evidence.length<evidenceLimits[0]||data.evidence.length>evidenceLimits[1]) throw new Error('Evidence count does not match difficulty');
  const suspects=new Set(data.suspects.map(x=>x.id));
  const evidence=new Set(data.evidence.map(x=>x.id));
  const clues=new Set(data.clues.map(x=>x.id));
  if(suspects.size!==data.suspects.length||evidence.size!==data.evidence.length) throw new Error('Duplicate record IDs');
  if(clues.size!==data.clues.length) throw new Error('Duplicate clue IDs');
  if(!suspects.has(data.solution.culpritId)) throw new Error('Culprit reference missing');
  for(const s of data.suspects) if(s.evidenceIds.some(x=>!evidence.has(x))) throw new Error('Suspect evidence reference missing');
  for(const e of data.evidence) if(e.relatedSuspectIds.some(x=>!suspects.has(x))) throw new Error('Evidence suspect reference missing');
  for(const e of data.evidence) if(e.clueIds.some(x=>!clues.has(x))) throw new Error('Evidence clue reference missing');
  for(const clue of data.clues) if(clue.evidenceIds.some(x=>!evidence.has(x))||clue.relatedSuspectIds.some(x=>!suspects.has(x))) throw new Error('Clue reference missing');
  if(data.solution.keyEvidenceIds.some(x=>!evidence.has(x))) throw new Error('Solution evidence reference missing');
  if(!data.solution.keyEvidenceIds.some(id=>data.evidence.find(item=>item.id===id)?.relatedSuspectIds.includes(data.solution.culpritId))) throw new Error('Key evidence does not connect to the canonical culprit');
  const clocks=data.timeline.map(item=>{const match=item.time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);if(!match)return null;const rawHour=Number(match[1]),minute=Number(match[2]);if(rawHour<1||rawHour>12||minute>59)throw new Error('Timeline contains an invalid clock time');let hour=rawHour%12;if(match[3].toUpperCase()==='PM')hour+=12;return hour*60+minute;});
  if(clocks.every(value=>value!==null)){let offset=0,previous=-1;for(const value of clocks){let current=value+offset;if(previous>=0&&current<previous){if(previous-current>720){offset+=1440;current+=1440;}else throw new Error('Timeline events are not chronological');}previous=current;}}
  return data;
}
