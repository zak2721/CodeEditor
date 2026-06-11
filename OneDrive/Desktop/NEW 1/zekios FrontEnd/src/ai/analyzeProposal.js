// @ts-nocheck
import { getModel } from "./gemini";

const stripFence = (s) => s.replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();

export async function analyzeProposal({ title, department, description }) {
  const model = getModel();
  const prompt = `You are an expert innovation evaluator for a university incubation center. Analyze the following student proposal and return ONLY a JSON object (no markdown) with keys: summary (string), strengths (array of 3 strings), weaknesses (array of 3 strings), suggestedScore (number out of 55), criteriaHints (object). Proposal title: ${title}. Department: ${department}. Description: ${description}.`;
  const res = await model.generateContent(prompt);
  const text = res.response.text();
  try {
    return JSON.parse(stripFence(text));
  } catch {
    const match = text.match(/\{[\s\S]*\}/);
    if (match) return JSON.parse(match[0]);
    throw new Error("AI returned unparseable response");
  }
}
