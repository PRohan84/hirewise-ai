// agents/scoreAggregator.ts
import { llm } from "../llm"
import { ATSState } from "../ATSState"

export async function scoreAggregator(state: ATSState): Promise<Partial<ATSState>> {
    // console.log(state.jdAnalysis);
    const w = state.jdAnalysis.weights

    const final =
        (state.skillScore || 0) * (w.skills || 0) +
        (state.experienceScore || 0) * (w.experience || 0) +
        (state.roleScore || 0) * (w.role || 0) +
        (state.domainScore || 0) * (w.domain || 0)

    return {
        finalScore: Math.round(final * 100)
    }
}
