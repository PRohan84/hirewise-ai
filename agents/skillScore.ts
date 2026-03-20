// agents/skillScore.ts
import { llm } from "../llm"
import { ATSState } from "../ATSState"
import { safeParseJSON } from "../utils"

export async function skillScoreAgent(state: ATSState): Promise<Partial<ATSState>> {
  //console.log("skillScoreAgent", state.normalizedSkills);
  const prompt = `
Compare must-have and nice-to-have skills.
Return score between 0 and 1 with reasoning.

Data:
${JSON.stringify(state.normalizedSkills)}
`

  const res = await llm.invoke(prompt)
  const { score } = safeParseJSON(res.content as string)

  return { skillScore: score }
}
