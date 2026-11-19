import mongoose from 'mongoose';
const schema=new mongoose.Schema({caseId:{type:mongoose.Schema.Types.ObjectId,ref:'Case',required:true},ownerSessionId:{type:String,required:true},viewedEvidenceIds:[String],selectedSuspectId:String,notes:{type:String,maxlength:4000},accusation:mongoose.Schema.Types.Mixed,status:{type:String,enum:['in_progress','completed'],default:'in_progress'},completedAt:Date},{timestamps:true});
schema.index({caseId:1,ownerSessionId:1},{unique:true});
export default mongoose.model('CaseProgress',schema);
