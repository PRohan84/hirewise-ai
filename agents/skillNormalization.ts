// agents/skillNormalizer.ts
import { llm } from "../llm"
import { ATSState } from "../ATSState"
import { safeParseJSON } from "../utils"

export async function skillNormalizer(state: ATSState): Promise<Partial<ATSState>> {
    const prompt = `
Normalize and map skills to canonical form.
Merge synonyms and related skills.

JD Skills:
${JSON.stringify(state.jdAnalysis)}

Resume Skills:
${JSON.stringify(state.resumeAnalysis)}

Return normalized skill map JSON only.
`

    const res = await llm.invoke(prompt)
    console.log("skillNormalization", res.content);
    return {
        normalizedSkills: safeParseJSON(res.content as string).normalized_skills
    }
}
