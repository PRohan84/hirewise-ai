// agents/experienceScore.ts
import { llm } from "../llm"
import { ATSState } from "../ATSState"
import { safeParseJSON } from "../utils"

export async function experienceScorer(state: ATSState): Promise<Partial<ATSState>> {
    const prompt = `
Evaluate experience relevance and recency.
Return score 0 to 1.

JD:
${JSON.stringify(state.jdAnalysis)}

Resume:
${JSON.stringify(state.resumeAnalysis)}
`

    const res = await llm.invoke(prompt)
    const { score } = safeParseJSON(res.content as string)

    return { experienceScore: score }
}