import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import connectDB from "./config/db.js"
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import User from "./models/User.js";
import Workspace from "./models/Workspace.js";
import authMiddleware from "./middleware/authMiddleware.js";
import Channel from "./models/Channel.js";
import Message from "./models/Message.js";
import http from "http";
import {Server} from "socket.io";
import upload from "./config/multer.js";
import Groq from "groq-sdk";
import path from "path";
import {extractPdfText} from "./utils/pdfExtractor.js";

dotenv.config();
const app=express();
const server=http.createServer(app); //we create the server//
const io=new Server(server,{
    cors:{
        origin: "http://localhost:5173",
        methods:["GET","POST"]
    },
});
io.use((socket,next)=>{
    try{
        const token=socket.handshake.auth.token;
        if(!token){
            return next(new Error("no token"));
        }
        const decoded=jwt.verify(
            token,
            process.env.JWT_SECRET,
        );
        socket.user=decoded;
        next();
    }catch(error){
        next(new Error("Invalid token"));
    }
});
io.on("connection",(socket)=>{
    console.log("User connected sucessfully",socket.id);
    socket.on("joinChannel",async(channelId)=>{
        try{
            const channel=await Channel.findById(channelId);
            if(!channel){
                socket.emit("accessDenied",{
                    message:"Channel not found",
                });
                return ;
            }
            if(channel.isPrivate&&!channel.allowedMembers.some(
                (member)=>member.toString()===socket.user.id
            )){
                socket.emit("accessDenied",{
                    message:"You don't have access to this channel",
                });
                return ;
            }
            socket.join(channelId);
            console.log(`Socket ${socket.id} joined ${channel.name}`);
        }catch(error){

        }
    });
    socket.on("sendMessage",async(data) => {
        try{
            const message=await Message.create({
                content:data.content,
                channel:data.channelId,
                sender:socket.user.id,
            });
            const populateMessage=await message.populate(
                "sender",
                "name email",
            );
            io.to(data.channelId).emit(
                "newMessage",
                populateMessage
            );
        }catch(error){
            console.log(error);
        }
    });
    socket.on("disconnect",()=>{
        console.log("User disconnected",socket.id);
    });
});

(async () => {
  await connectDB();
  app.use(cors());
  app.use(express.json());
  app.use("/uploads",express.static("uploads"));//this means all the uploaded file can be expressed as a url//
  const groq=new Groq({
    apiKey:process.env.GROQ_API_KEY,
  });
  app.post("/ai/summarize",authMiddleware,async(req,res)=>{
    try{
        const {channelId}=req.body;
        const messages=await Message.find({
            channel:channelId,
            isDeleted:false,
        }).populate("sender","name");
        const transcript=messages.map((msg)=>{
            if(msg.fileUrl){                       //this transcript converts the json data into plain text so that the ai can read and act accordingly//
                return `${msg.sender?.name || "Unknown"} uploaded ${msg.fileName}`;
            }
            return `${msg.sender?.name || "Unknown"}: ${msg.content}`;
        }).join("\n");
        const aiResponse=await groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages:[
                {
                    role:"system",
                    content:"You are an AI assistant that summarizes team discussions. Return a concise summary with bullet points and action items.Return in plain text not with **,no * anywhere in the summary",
                },
                {
                    role:"user",
                    content:transcript,
                },
            ],
        });
        res.json({
            summary:aiResponse.choices[0].message.content,
        })
    }catch(error){
        res.status(500).json({
            messsage:"SOME ERROR",
        });
    }
  });
  app.get("/",(req,res)=>{
      res.send("Backend running");
  });
  app.post("/message/delete",authMiddleware,async(req,res)=>{
    try{
        const {messageId}=req.body;
        const message=await Message.findById(messageId);
        if(!message){
            return res.status(404).json({
                message:"Message not found",
            });
        }
        if(message.sender.toString()!=req.user.id){
            return res.status(403).json({
                message:"Not allowed",
            });
        }
        message.isDeleted=true;
        await message.save();
        res.json({
            message:"The message has been deleted",
        });
    }catch(error){
        res.status(500).json({
            message:"ERROR",
        });
    }
  });
  app.post("/ai/chat-pdf",authMiddleware,async(req,res)=>{
    try{
        const {messageId,question}=req.body;
        const message=await Message.findById(messageId);
        if(!message||!message.fileUrl){
            return res.status(404).json({
                message:"PDF not found",
            });
        }
        const filePath = path.join(process.cwd(), message.fileUrl);//This line provides the location where the file is present//
        const fullText=await extractPdfText(filePath); //This changes the pdf in text form
        const aiResponse=await groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages:[
                {
                    role:"system",
                    content:"Answer the user's question ONLY using the provided PDF. If the answer is not in the PDF, clearly say that the information is not available. Reply in plain text.",
                },
                {
                    role:"user",
                    content:`PDF Content ${fullText} QUESTIONS ${question}`,
                },
            ],
        }
        );
        res.json({
            answer:aiResponse.choices[0].message.content,
        });
    }catch(error){
        res.status(500).json({
            message:"THERE IS A ERRROR",
        });
    }
  })
  app.post("/ai/summarize-pdf",authMiddleware,async(req,res)=>{
    try{
        const {messageId}=req.body;
        const message=await Message.findById(messageId);
        if(!message||!message.fileUrl){
            return res.status(404).json({
                message:"PDF not found",
            });
        }
        const filePath = path.join(process.cwd(), message.fileUrl);
        const fullText=await extractPdfText(filePath);
        const aiResponse=await groq.chat.completions.create({
            model:"llama-3.3-70b-versatile",
            messages:[
                {
                    role:"system",
                    content:"Summarize this pdf in simple bulletin points and without using **",
                },
                {
                    role:"user",
                    content:fullText,
                },
            ],
        });
        res.json({
            summary:aiResponse.choices[0].message.content,
        });
    }catch(error){
        res.status(500).json({
            message:"I guess we will never know",
        });
    }

  })
  app.post("/message/upload",authMiddleware,upload.single("file"), async(req,res)=>{
    try{                                 //the upload.single("file") means that expect only one file with the name "file"//
        const {channelId}=req.body;
        const message=await Message.create({
            content:"",
            sender:req.user.id,                 //req.file consits of {originalname: ....,filename:.....,mimetype:....}//
            channel:channelId,
            fileUrl:`/uploads/${req.file.filename}`,
            fileName:req.file.originalname,
            fileType:req.file.mimetype,
        });
        const populateMessage=await message.populate("sender","name email");
        io.to(channelId).emit("newMessage",populateMessage);
        res.status(202).json({
            message:"File uploaded sucessfully",
            data:populateMessage,
        });
    }catch(error){
        console.log("ERROR",error),
        res.status(500).json({
            message:error.message,
        });
    }
  })
  app.post("/login",async (req,res)=>{
    try{
        const {email,password}=req.body;
        const user=await User.findOne({email});
        if(!user){
            return res.status(404).json({
                message:"User not found",
            });
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(401).json({
                message:"Invalid password",
            })
        }
        const token=jwt.sign(
            {
                id:user._id,
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"7d",
            }
        );
        res.status(200).json({
            message:"Login sucessful",token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
            },
        });
    }catch(error){
        console.log(error);
        res.status(500).json({
            message:error.message,
        });
    }
  });
  app.post("/register",async(req,res)=>{
      try{
          const {name,email,password}=req.body;
          const existingUser=await User.findOne({
              email
          });
          if(existingUser){
              return res.status(409).json({
                  message:"User already exists"
              });
          }

          const hashPassword=await bcrypt.hash(password,10);

          const user=await User.create({
              name,
              email,
              password:hashPassword,
          });
          res.status(201).json({
              message:"User created sucessfully",
              user
          });
      }catch(error){
          console.log(error);
          res.status(501).json({
              message:error.message,
          });
          
      }
  });
  app.post("/workspace/create",authMiddleware,async(req,res)=>{
    try{
        const {name,description}=req.body;
        const workspace=await Workspace.create({
            name,
            description,
            owner:req.user.id,
            members:[req.user.id]
        });
        res.status(201).json({
            message:"Workspace created sucessfully",
            workspace
        });
    }catch(error){
        res.status(500).json({
            message:error.message,
        });
    }
  });
  app.get("/workspace/all",authMiddleware, async(req,res)=>{
    try{
        const workspaces=await Workspace.find({
            members:req.user.id,
        });
        res.status(200).json({
            workspaces,
        });
    }catch(error){
        res.status(500).json({
            message:error.message,
        });
    }
  });
  app.post("/workspace/invite",authMiddleware,async(req,res)=>{
    try{
        const{workspaceId,email}=req.body;
        const workspace=await Workspace.findById(workspaceId);
        if(!workspace){
            return res.status(404).json({
                message:"Workspace not found",
            });
        }
        const user=await User.findOne({email});
        if(!user){
            return res.status(404).json({
                message:"User not found",
            });
        }
        workspace.members.push(user._id);
        await workspace.save();
        res.status(202).json({
            message:"User added to workspace",
            workspace
        });

    }catch(error){
        console.log(error);
    }
  });
  app.post("/channel/create",authMiddleware,async(req,res)=>{
    try{
        const {name,workspaceId,isPrivate}=req.body;
        const workspace=await Workspace.findById(workspaceId);
        if(!workspace){
            return res.status(404).json({
                message:"Workspace not found",
            });
        }
        if(!workspace.members.some(member=>member.toString()===req.user.id)){
            return res.status(403).json({
                message:"You are not a member of this workspace", //here as the member is in object mode but actually the member type is string so we first change the object to string//
            });
        }
        const channel=await Channel.create({
            name,
            workspace:workspaceId,
            isPrivate,
            creator:req.user.id,
            allowedMembers:isPrivate?[req.user.id]:[],
        });
        res.status(201).json({
            message:"Channel created sucessfully",channel
        });
    }catch(error){
        res.status(500).json({
            message:error.message,
        });
    }
  });
  app.get("/channel/:workspaceId",authMiddleware,async(req,res)=>{
    try{
        const {workspaceId}=req.params;//here the workspaceId is coming from the url and url info is stored in req.params//
        const channels=await Channel.find({
            workspace:workspaceId,
        });
        res.status(201).json({
            channels,
        });
    }catch(error){
        res.status(500).json({
            message:error.message,
        });
    }
  });
  app.post("/channel/invite",authMiddleware,async(req,res)=>{
    try{
        const {channelId,email}=req.body;
        const channel=await Channel.findById(channelId);
        if(!channel){
            return res.status(404).json({
                message:"Channel not found",
            });
        }
        if(channel.creator.toString()!==req.user.id){
            return res.status(404).json({
                message:"Only creator can add other members",
            });
        }
        const user=await User.findOne({email});
        if(!user){
            return res.status(404).json({
                message:"User not found",
            });
        }
        if(channel.allowedMembers.some(member=>member.toString()===user._id.toString())){
            return res.status(400).json({
                message:"User already added",
            });
        }
        channel.allowedMembers.push(user._id);
        await channel.save();
        res.status(200).json({
            message:"User added sucessfully",
        });
    }catch{
        res.status(500).json({
            message:error.message,
        });
    }
  });
  app.get("/channel/:channelId/members",authMiddleware,async(req,res)=>{
    try{
        const {channelId}=req.params;
        const channel=await Channel.findById(channelId).populate("creator","name email").populate("allowedMembers","name email");
        if(!channel){
            return res.status(404).json({
                message:"Channel not found",
            });
        }
        res.status(202).json({
            creator:channel.creator,
            members:channel.allowedMembers,
        });
    }catch(error){
        res.status(500).json({
            message:error.message,
        });
    }
  });
  app.post("/channel/remove-member",authMiddleware,async(req,res)=>{
    try{
        const {channelId,memberId}=req.body;
        const channel=await Channel.findById(channelId);
        if(!channel){
            return res.status(404).json({
                message:"Choose a channel first",
            });
        }
        if(channel.creator.toString()===memberId){
            return res.status(404).json({
                message:"Only creator can remove members",
            });
        }
        channel.allowedMembers=channel.allowedMembers.filter(
            (member)=>member.toString()!==memberId
        );
        await channel.save();
        res.status(200).json({
            message:"Member removed sucessfully",
        });
    }catch(error){
        res.status(500).json({
            message:error.message,
        });
    }
  });
  app.post("/message/send",authMiddleware,async(req,res)=>{
    try{
        const {content,channelId,replyTo}=req.body;
        const message=await Message.create({
            content,
            sender:req.user.id,
            channel:channelId,
            replyTo:replyTo||null,
        });
        res.status(201).json({
            message:"Message sent sucessfully",
            data: message,
        });
    }catch(error){
        res.status(500).json({
            message:error.message,
        });
    }
  });
  app.get("/message/:channelId",authMiddleware,async(req,res)=>{
    try{
        const {channelId}=req.params;
        const channel=await Channel.findById(channelId);
        if(!channel){
            return res.status(404).json({
                message:"Channel not found",
            });
        }
        if(channel.isPrivate && !channel.allowedMembers.some(
            (member)=>member.toString()==req.user.id
        )){
            return res.status(403).json({
                message:"Access denied",
            });
        }
        const messages=await Message.find({
            channel:channelId,
        }).populate("sender","name email"); //this populate means initially sender just had the id now it has name and email of who send//
        res.status(200).json({
            messages,
        });
    }catch(error){
        res.status(500).json({
            message:error.message,
        });
    }
  });
  const PORT=5000;
  server.listen(PORT,()=>{
      console.log(`Server is running on port ${PORT}`);
  });
})();