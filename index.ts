// index.ts
import * as dotenv from "dotenv";
dotenv.config();

import { invokeScoreGraph } from "./graph/scoreGraph";

import * as fs from "fs";
import pdf from "pdf-parse";

async function readResume(filePath: string): Promise<string> {
    if (!fs.existsSync(filePath)) {
        throw new Error(`Resume file not found at path: ${filePath}`);
    }
    const ext = filePath.split('.').pop()?.toLowerCase();

    if (ext === 'pdf') {
        const dataBuffer = fs.readFileSync(filePath);
        // @ts-ignore
        const parser = typeof pdf === "function" ? pdf : (pdf.default || pdf);
        const data = await parser(dataBuffer);
        return data.text;
    } else {
        // Assume text file
        return fs.readFileSync(filePath, 'utf-8');
    }
}

async function main() {
    const sampleJD = `
    Software Engineer - Backend
    
    Responsibilities:
    - Build scalable microservices using TypeScript and Node.js.
    - Experience with LangGraph or similar graph-based orchestration.
    - Strong understanding of LLMs and prompt engineering.
    
    Requirements:
    - 3+ years of experience in backend development.
    - Proficiency in TypeScript.
    - Degree in Computer Science or related field.
    `;

    // Take the path from command line arg, or default to "resume.pdf" in the project root
    const resumePath = process.argv[2] || "resume.pdf";
    console.log(`Reading resume from: ${resumePath}...`);

    let resumeText = "";
    try {
        resumeText = await readResume(resumePath);
        console.log(`Successfully extracted ${resumeText.length} characters from the resume.`);
    } catch (err: any) {
        console.error(err.message);
        console.error("Please place a 'resume.pdf' file in the directory or pass the path: npm run dev -- <path/to/resume.pdf>");
        process.exit(1);
    }

    console.log("Running ATS Score Graph...");
    try {
        const result = await invokeScoreGraph(sampleJD, resumeText);
        console.log("\n--- Project Execution Successful ---");
        console.log("finalScore", result.finalScore);
        console.log("explanation", result.explanation);
        // Result is already logged in invokeScoreGraph
    } catch (error) {
        console.error("Error executing graph:", error);
    }
}

main();
