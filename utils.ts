// utils.ts

/**
 * Safely parses JSON from an LLM response, handling markdown code blocks
 * and common parsing issues.
 */
export function safeParseJSON(text: string): any {
    try {
        // 1. Try direct parsing first
        return JSON.parse(text);
    } catch (e) {
        // 2. Try extracting from markdown code blocks
        const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
        if (jsonMatch && jsonMatch[1]) {
            try {
                return JSON.parse(jsonMatch[1]);
            } catch (innerError) {
                console.error("Failed to parse JSON from code block:", innerError);
                throw innerError;
            }
        }

        // 3. Fallback: try to find anything that looks like a JSON object/array
        const boundaryMatch = text.match(/(\{[\s\S]*\}|\[[\s\S]*\])/);
        if (boundaryMatch && boundaryMatch[1]) {
            try {
                return JSON.parse(boundaryMatch[1]);
            } catch (innerError) {
                console.error("Failed to parse JSON from boundary match:", innerError);
                throw innerError;
            }
        }

        console.error("No valid JSON found in LLM response:", text);
        throw e;
    }
}
