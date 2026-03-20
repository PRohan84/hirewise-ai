// agents/jdAnalyzer.ts
import { ATSState } from "../ATSState"
import { llm } from "../llm"
import { safeParseJSON } from "../utils"


export async function jdAnalyzer(state: ATSState): Promise<Partial<ATSState>> {
    const prompt = `
Extract from the job description:
- must_have_skills
- nice_to_have_skills
- min_experience
- seniority
- domain
- scoring weights

Return JSON only.
  
JD:
${state.jdText}
`

    const res = await llm.invoke(prompt)
    //console.log("jdAnalyzer", res.content);
    return {
        jdAnalysis: safeParseJSON(res.content as string)
    }
}
