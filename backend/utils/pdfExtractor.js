import fs from "fs/promises";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

export async function extractPdfText(filePath) {
    const data = await fs.readFile(filePath);

    const pdf = await pdfjsLib.getDocument({
        data: new Uint8Array(data),
    }).promise;

    let fullText = "";

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
        const page = await pdf.getPage(pageNum);
        const textContent = await page.getTextContent();

        fullText += textContent.items
            .map((item) => item.str)
            .join(" ");

        fullText += "\n";
    }

    return fullText;
}//we will be using this function to get the text//