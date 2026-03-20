// agents/resumeAnalyzer.ts
import { llm } from "../llm"
import { ATSState } from "../ATSState"
import { safeParseJSON } from "../utils"

export async function resumeAnalyzer(state: ATSState): Promise<Partial<ATSState>> {
    // console.log("resumeAnalyzer", state.resumeText);
    const prompt = `
Extract from resume:
- skills with years and last used
- normalized job titles
- domains worked in

Infer skills if implied.
Return JSON only.

Resume:
${state.resumeText}
`

    const res = await llm.invoke(prompt)
    // console.log("resumeAnalyzer", res.content);
    return {
        resumeAnalysis: safeParseJSON(res.content as string)
    }
}
