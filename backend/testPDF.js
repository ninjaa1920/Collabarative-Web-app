import fs from "fs/promises";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";
import Groq from "groq-sdk";
import dotenv from "dotenv";
dotenv.config();
const groq=new Groq({
    apiKey:process.env.GROQ_API_KEY,  //this is like now groq is my ai assistant//
});
async function extractText() {
    // Read your uploaded PDF
    const data = await fs.readFile(
        "./uploads/1781880200626-Foundation Website Improvement Analysis.pdf"
    );

    // Load the PDF
    const pdf = await pdfjsLib.getDocument({
        data: new Uint8Array(data), //this parse the document//
    }).promise;

    let fullText = "";

    // Read every page
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
        const page = await pdf.getPage(pageNum);

        const textContent = await page.getTextContent();   //this loop through every page in the loop,then join all pages text//

        const pageText = textContent.items
            .map((item) => item.str)
            .join(" ");

        fullText += pageText + "\n";
    }
    return fullText;
}

const fullText=await extractText();
const aiResponse = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
        {
            role: "system",
            content:
                "You summarize PDF documents. Return a concise summary with bullet points and important action items in plain text.",
        },
        {
            role: "user",
            content: fullText,
        },
    ],
});

console.log(aiResponse.choices[0].message.content);