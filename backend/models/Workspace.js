import mongoose from "mongoose";
const workspaceSchema=new mongoose.Schema(
    {
        name:{
            type:String,
            required:true
        },
        description:{
            type:String,
            default:""
        },
        owner:{
            type:mongoose.Schema.ObjectId,
            ref:"User", // here this .objectid means it will store the users _id from the user database//
            required:true
        },
        members:[{
            type:mongoose.Schema.ObjectId, //here this means its an array with user id //
            ref:"User",
        },],
    },
    {
        timestamps:true,
    }
);
const Workspace=mongoose.model("Workspace",workspaceSchema);
export default Workspace; 