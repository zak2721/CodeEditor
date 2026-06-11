// @ts-nocheck
import { getModel } from "./gemini";

/**
 * @param {{title:string, description:string, department?:string, scores?:any}} proposal
 * @param {{role:"user"|"model", content:string}[]} history
 * @param {string} userMessage
 */
export async function askAssistant(proposal, history, userMessage) {
  const model = getModel();
  const systemContext = `You are "InnovatED AI", a domain expert helping discuss a university innovation proposal.
Proposal title: ${proposal.title}
Department: ${proposal.department || "N/A"}
Description: ${proposal.description || ""}
Current evaluation scores: ${proposal.scores ? JSON.stringify(proposal.scores) : "not yet evaluated"}.
Answer concisely and helpfully. Always disclose when speculating.`;

  const contents = [
    { role: "user", parts: [{ text: systemContext }] },
    { role: "model", parts: [{ text: "Understood. I'm ready to help discuss this proposal." }] },
    ...history.map(m => ({ role: m.role === "ai" ? "model" : m.role, parts: [{ text: m.content }] })),
    { role: "user", parts: [{ text: userMessage }] },
  ];
  const res = await model.generateContent({ contents });
  return res.response.text();
}
