import mongoose from "mongoose";
const messageSchema=new mongoose.Schema(
    {
        content:{
            type:String,
            default:"",
        },
        sender:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true,
        },
        channel:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Channel",
            required:true,
        },
        replyTo:{
            type:mongoose.Schema.Types.ObjectId, //this is used when we want to do threaded reply to a chat//
            ref:"Message",
            default:null,
        },
        isDeleted:{
            type:Boolean,
            default:false,
        },
        edited:{
            type:Boolean,
            default:false,
        },
        fileUrl:{
            type:String,
            default:"",
        },
        fileName:{
            type:String,
            default:"",
        },
        fileType:{
            type:String,
            default:"",
        },
        transcript:{
            type:String,
            default:"",
        },
        summary:{
            type:String,
            default:"",
        }
    },
    {
        timestamps:true,
    }
);
const Message=mongoose.model("Message",messageSchema);
export default Message;