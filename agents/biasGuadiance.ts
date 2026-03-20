// agents/biasGuardian.ts
import { llm } from "../llm"
import { ATSState } from "../ATSState"
import { safeParseJSON } from "../utils"

export async function biasGuardianAgent(
    state: ATSState
): Promise<ATSState> {

    const prompt = `
You are an ATS Bias & Sanity Guardian.

Check the following:
1. Score fairness
2. Hidden bias (age, gender, education prestige)
3. Logical consistency between role, experience, and score

If issues found:
- list biasFlags
- suggest adjusted_score (0–100)
Else:
- biasFlags empty
- adjusted_score = final_score

Return JSON only.

DATA:
JD:
${JSON.stringify(state.jdAnalysis)}

Resume:
${JSON.stringify(state.resumeAnalysis)}

Scores:
${JSON.stringify({
        skill: state.skillScore,
        experience: state.experienceScore,
        role: state.roleScore,
        final: state.finalScore
    })}
`

    const res = await llm.invoke(prompt)
    const output = safeParseJSON(res.content as string)

    return {
        ...state,
        biasFlags: output.biasFlags,
        adjustedScore: output.adjusted_score
    }
}
