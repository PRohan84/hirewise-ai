# hirewise-ai

An intelligent Applicant Tracking System (ATS) built with TypeScript, Node.js, and LangGraph. This tool evaluates a candidate's resume (PDF or Text) against a Job Description, utilizing various specialized AI agents to compute a comprehensive match score and provide a detailed explanation.

## Features

- **LangGraph Orchestration**: Uses a directed graph to coordinate multiple specialized scoring agents.
- **Multi-Agent Evaluation**: Features distinct nodes for:
  - Job Description Analysis
  - Resume Analysis
  - Skill Normalization
  - Bias Guidance
  - Skill Scoring
  - Experience Scoring
  - Role Scoring
  - Score Aggregation
  - Final Explanation Generation
- **PDF & Text Support**: Parses candidate resumes directly from PDFs or plain text files.
- **LLM Integration**: Built on top of LangChain with support for multiple model providers (Google GenAI, OpenAI, xAI).

## Prerequisites

- Node.js (v18+ recommended)
- npm

## Installation

1. Clone or clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables by copying `.env.example` or creating a `.env` file:
   ```env
   # Add your specific LLM provider API Keys
   OPENAI_API_KEY=your_openai_api_key
   # GOOGLE_API_KEY=your_google_api_key
   ```

## Usage

Place a candidate's resume (e.g., `resume.pdf`) in the project root directory.

Run the evaluation script:
```bash
npm run dev
```

You can also pass a specific path to a resume file:
```bash
npm run dev -- path/to/candidate_resume.pdf
```

The system will parse the resume, evaluate it against the job description using the score graph, and output a `finalScore` and a detailed `explanation`.

## Tech Stack

- **Language**: TypeScript
- **Framework & AI orchestration**: [LangGraph.js](https://github.com/langchain-ai/langgraphjs), LangChain
- **PDF Parsing**: `pdf-parse`

## License

This project is licensed under the MIT License.
