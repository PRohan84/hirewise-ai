// graph/scoreGraph.ts

import { Annotation, StateGraph } from "@langchain/langgraph";
import { jdAnalyzer } from "../agents/jdAnalyzer";
import { resumeAnalyzer } from "../agents/resumeAnalyzer";
import { skillNormalizer } from "../agents/skillNormalization";
import { skillScoreAgent } from "../agents/skillScore";
import { experienceScorer } from "../agents/experienceScore";
import { roleScorer } from "../agents/roleScore";
import { scoreAggregator } from "../agents/scoreAggregator";
import { explainAgent } from "../agents/explainer";
import { biasGuardianAgent } from "../agents/biasGuadiance";

const ATSAnnotation = Annotation.Root({
    jdText: Annotation<string>(),
    resumeText: Annotation<string>(),
    jdAnalysis: Annotation<any>(),
    resumeAnalysis: Annotation<any>(),
    normalizedSkills: Annotation<any>(),
    skillScore: Annotation<number>(),
    experienceScore: Annotation<number>(),
    roleScore: Annotation<number>(),
    domainScore: Annotation<number>(),
    finalScore: Annotation<number>(),
    explanation: Annotation<string>(),
    biasFlags: Annotation<string[]>(),
    adjustedScore: Annotation<number>()
})

type ATSNode =
    | "__start__"
    | "__end__"
    | "jd"
    | "resume"
    | "normalize"
    | "skill score"
    | "experience score"
    | "role score"
    | "aggregator"
    | "explainer";

const graph = new StateGraph(ATSAnnotation)

graph.addNode("jd", jdAnalyzer)
graph.addNode("resume", resumeAnalyzer)
graph.addNode("normalize", skillNormalizer)

graph.addNode("skill score", skillScoreAgent)
graph.addNode("experience score", experienceScorer)
graph.addNode("role score", roleScorer)

graph.addNode("aggregator", scoreAggregator)
graph.addNode("explainer", explainAgent)

graph.addNode("biasCheck", biasGuardianAgent)

// graph edges
const graphAny = graph as any;
graphAny.addEdge("__start__", "jd")

graphAny.addEdge("jd", "resume")
graphAny.addEdge("resume", "normalize")

graphAny.addEdge("normalize", "skill score")
graphAny.addEdge("normalize", "experience score")
graphAny.addEdge("normalize", "role score")

graphAny.addEdge("skill score", "aggregator")
graphAny.addEdge("experience score", "aggregator")
graphAny.addEdge("role score", "aggregator")

graphAny.addEdge("aggregator", "biasCheck")
graphAny.addEdge("biasCheck", "explainer")
graphAny.addEdge("explainer", "__end__")
//graphAny.addEdge("aggregator", "__end__")

//execute the graph
// console.log(graph);
export const atsScoreGraph = graph.compile();

export async function invokeScoreGraph(jdText: string, resumeText: string) {
    const result = await atsScoreGraph.invoke({
        jdText,
        resumeText
    })
    //console.log("result from Graph", result);
    //console.log("finalScore", result.finalScore);
    //console.log("explanation", result.explanation);
    return result;
}

