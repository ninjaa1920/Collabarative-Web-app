import Groq from "grok-sdk";
import fs from "fs";
const groq=new Groq({
    apiKey:process.env.GROQ_API_KEY,
});
export const transcribeAudio=async(requestAnimationFrame,res)=>{
    try{
        const filePath=req.file.path;
        const transcription=await groq.audio.transcriptions.create({
            file:fs.createReadStream(filePath),
            model: "whisper-large-v3",
            response_format: "verbose_json",
        });
        res.json({
            transcript:transcription.text,
        });
    }catch(error){
        console.log(error);
        res.status(500).json({
            message:"Transcription failed",
        });
    }
};