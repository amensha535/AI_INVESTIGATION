import mongoose from 'mongoose';
const {Schema}=mongoose;
const suspect=new Schema({id:{type:String,required:true},name:{type:String,required:true},role:String,background:String,motive:String,alibi:String,statement:String,evidenceIds:[String]},{_id:false});
const evidence=new Schema({id:{type:String,required:true},type:{type:String,required:true},title:String,description:String,content:Schema.Types.Mixed,timestamp:String,relatedSuspectIds:[String],clueIds:[String],reliability:String,media:Schema.Types.Mixed},{_id:false});
const clue=new Schema({id:{type:String,required:true},title:{type:String,required:true},description:{type:String,required:true},evidenceIds:[String],relatedSuspectIds:[String]},{_id:false});
const timeline=new Schema({time:String,title:String,description:String,event:String},{_id:false});
const CaseSchema=new Schema({title:{type:String,required:true},scenario:{type:String,required:true},summary:{type:String,required:true},difficulty:{type:String,enum:['easy','medium','hard'],required:true},caseType:String,status:{type:String,enum:['generating','ready','failed'],default:'generating',index:true},generationId:String,incident:Schema.Types.Mixed,suspects:[suspect],timeline:[timeline],evidence:[evidence],clues:[clue],solutionRef:{type:Schema.Types.ObjectId,ref:'CaseSolution'},generationModel:String,validationStatus:String,ownerSessionId:{type:String,required:true,index:true},accusation:Schema.Types.Mixed,completedAt:Date},{timestamps:true});
CaseSchema.index({ownerSessionId:1,createdAt:-1});
export default mongoose.model('Case',CaseSchema);
