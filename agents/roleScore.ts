// agents/roleScore.ts
import { llm } from "../llm"
import { ATSState } from "../ATSState"
import { safeParseJSON } from "../utils"

export async function roleScorer(state: ATSState): Promise<Partial<ATSState>> {
    const prompt = `
Compare job titles and seniority.
Return score 0 to 1.

JD Role:
${state.jdAnalysis.seniority}

Resume Titles:
${JSON.stringify(state.resumeAnalysis.titles || state.resumeAnalysis.normalized_job_titles)}
`

    const res = await llm.invoke(prompt)
    //console.log("roleScorer", res.content);
    const { score } = safeParseJSON(res.content as string)
    //console.log("roleScore", score);
    return { roleScore: score }
}