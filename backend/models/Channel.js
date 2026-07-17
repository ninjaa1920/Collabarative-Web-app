import mongoose from "mongoose";
const channelSchema=new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,
        },
        workspace:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Workspace",
            required:true,
        },
        isPrivate:{
            type:Boolean, // means only allowed user can join the channel//
            default:false,
        },
        creator:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true,
        },
        allowedMembers:[{
            type:mongoose.Schema.Types.ObjectId, //these are the lost of the allowed users//
            ref:"User",
        },],
    },
    {
        timestamps:true,
    }
);
const Channel=mongoose.model("Channel",channelSchema);
export default Channel;