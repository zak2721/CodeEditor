// @ts-nocheck
import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

let _client = null;
export const getGemini = () => {
  if (!apiKey) throw new Error("VITE_GEMINI_API_KEY not configured");
  if (!_client) _client = new GoogleGenerativeAI(apiKey);
  return _client;
};

export const getModel = (model = "gemini-1.5-flash") => getGemini().getGenerativeModel({ model });
