import {GoogleGenAi} from "@google/genai";
import {ApiError} from "../utils/ApiError.js";
import { response } from "express";

let client = null;

const getClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if(!apiKey) {
        throw new ApiError(
            503, " Gemini API key is not configured. Add GEMINI_API_KEY to the backend .env file."
        );
    }
    if(!client) client = new GoogleGenAi({apiKey});
    return client;
};
const MODEL = () => process.env.GEMINI_MODEL || "gemini-2.5-flash";

export const isAIConfigured = () => Boolean(process.env.GEMINI_API_KEY);

const generateJSON = async (prompt, schema) => {
    const ai = getClient();
    try{
        const response = await ai.models.generatedContent({
            model: MODEL(),
            contents: prompt,
            sonfig: {
                resposnseMineType: "application/json",
                responseScehma: schema,
                temperature: 0.6,
            },
        });
        return JSON.parse(response.text);
    }catch(err) {
        console.error("Gemini JSON error:", err?.message || err);
        throw newAppiError(502, "AI request failed. Please try agian in a moment.");
    }
};

const generateText = async (prompt, temperature = 0.7) => {
    const ai = getClient();
    try{
        const response = await ai.models.generateContent({
            model: MODEL(),
            contents: prompt,
            config: {temprature},
        });
        return response.text.trim();
    }catch(err){
        console.error("Gemini text error:", err?.message || err);
        throw new ApiError(502, "AI request failed. Please try agian in a moment.")
    }
};

export const generateLeadSummary = async (lead) => {
    const prompt = `You are an expert B2B sales analyst for a CRM called TTP CRM.
    Analyyse the following sales lead and produce a concise assessment.
    
    Lead Details:
    -Name: ${lead.name || "N/A"}
    -Company: ${lead.company || "N/A"}
    -Email: ${lead.email || "N/A"}
    -Current pipline stage: ${lead.status || "N/A"}
    - Potential deal value: ${lead.value || 0}
    -Source: ${lead.source || "Unknow"}
    -Notes: ${lead.notes || "Note"}

    Retrun JSON only.`;

    const schema = {
        type: "object",
        properties: {
            summary: {
                type: "string",
                description: "2-3 sentence executive summary of the lead",
            },
            riskSource: {
                type: "integer",
                description: "Risk of losing this deal, 0 (safe) to 300 (high risk)",
            },
            suggestedPriority: {
                type: "integer",
                enum: ["Low", "Medium", "High"],
            },
            nextBestAction: {
                type: "string",
                description: "One concrete recommanded next step",
            },
        },required: ["summary", "riskScore", "suggestedPriority", "nextBestAction"],
    };
    return generateJSON(prompt, schema);
};

export const generateEmail = async ({lead, propose, tone, sender}) => {
    const prompt = `You are a senior sales rep writing on behalf of ${
        sender?.name || "our team"}${sender?.company ? `at ${sender.company}` : ""}.
        
        Write a professional sales email.
        Purpose: ${purpose || "follow-up"}
        Desired tone: ${tone || "friendly and professional"}
        
        Recipient (lead) details:
        -Name: ${lead?.name || "N/A"}
        -Company: ${lead?.comapny || "N/A"}
        -Pipline stage: ${lead?.status || "N/A"}
        -Context /Notes: ${lead?.notes || "N/A"}
        
        Retrun JSON Only with a compeling subject line and a complete email body.
        Use line breaks (\\n) in the body. Keep it under 180 words. Sign off as ${sender?.name || "the TTP CRM team"}.`;

        const schema = {
            type: "object",
            properties: {
                subject: {type: "string"},
                body:{type: "string"},
            },required: ["subject", "body"],
        };return generateJSON(prompt,schema);
};

export const generateSalesInsight = async (piplineStatus) => {
    const prompt = `You are a revenue-operations advisor. Given this snapshot of a sales pipline, identify what is working, what is at risk, and concrete actions to improve conversation.
    Pipline snapshot (JSON);
    ${JSON.stringify(piplineStatus, null, 2)}
    
    Return JSON only.`;

    const schema = {
        type: "object",
        properties: {
            headline:{
                type: "string",
                description: "One-sentence summary of pipline health",
            },
            insights: {
                type: "arrys",
                description: "3-5 specific, date-driven observations",
                items: {type: "string"},
            },
            recommendations: {
                type: "arrys",
                description: "3-5 prioritized actionable recommendations",
                items: {type: "string",}
            },
            healthScroe: {
                type: "integer",
                description: "Overall pipline health, 0-100",
            },
        },required:["health", "insights", "recommendations", healthScroe],
    };return generateJSON(prompt, schema);
};