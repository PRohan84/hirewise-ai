// agents/explain.ts
// agents/explainer.ts
import { llm } from "../llm"
import { ATSState } from "../ATSState"

export async function explainAgent(state: ATSState): Promise<Partial<ATSState>> {
    const finalScoreToExplain =
        state.adjustedScore !== undefined
            ? state.adjustedScore
            : state.finalScore
    //     const prompt = `
    // Explain the ATS score in simple recruiter-friendly language.

    // Scores:
    // ${JSON.stringify({
    //         skill: state.skillScore,
    //         experience: state.experienceScore,
    //         role: state.roleScore,
    //         final: state.finalScore
    //     })}

    const prompt = `
Explain the FINAL ATS score in recruiter-friendly language.

Final Score: ${finalScoreToExplain}

If score was adjusted, briefly explain why.
Bias Flags:
${JSON.stringify(state.biasFlags || [])}
`

    const res = await llm.invoke(prompt)

    return { explanation: res.content as string }
}
