import mongoose from 'mongoose';
const schema=new mongoose.Schema({caseId:{type:mongoose.Schema.Types.ObjectId,ref:'Case',required:true,unique:true},culpritId:{type:String,required:true},motive:{type:String,required:true},method:{type:String,required:true},keyEvidenceIds:[String],explanation:{type:String,required:true},timelineExplanation:{type:String,required:true}},{timestamps:true});
export default mongoose.model('CaseSolution',schema);
