// atsState.ts
export interface ATSState {
    jdText: string
    resumeText: string

    jdAnalysis: any
    resumeAnalysis: any
    normalizedSkills: any

    skillScore: number
    experienceScore: number
    roleScore: number
    domainScore: number

    finalScore: number
    explanation: string

    biasFlags?: string[]
    adjustedScore?: number
}
