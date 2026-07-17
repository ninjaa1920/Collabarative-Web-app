import Groq from "groq-sdk";
import dotenv from "dotenv";
dotenv.config();
const groq=new Groq({
    apiKey:process.env.GROQ_API_KEY,  //this is like now groq is my ai assistant//
});
async function test() {
    const response = await groq.chat.completions.create({ //this is like equivalent of telling ai i have a question//
        model: "llama-3.3-70b-versatile", //we are choosing this model for summarizing//
        messages: [
            {
                role: "user",
                content: "Summarize: Today we implemented file uploads and private channels in our collaboration app." //this is the prompt ,we are asking the ai to summarize that tpday we implemented file upload//
            }
        ]
    });//this whole thing is asked to the ai and in return the answer which the ai gives is stored in response it looks like inside choices there is another part message inside which the answer is given there are many choices but we choose the first one//
    console.log(response.choices[0].message.content);
}
test();
