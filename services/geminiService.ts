import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisReport } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    estimatedPh: { type: Type.NUMBER, description: "The estimated pH level of the soil based on the image." },
    estimatedMoisture: { type: Type.NUMBER, description: "The estimated moisture content (%) of the soil based on the image." },
    estimatedTemperature: { type: Type.NUMBER, description: "The estimated temperature (°C) of the soil based on visual cues in the image." },
    estimatedNitrogen: { type: Type.NUMBER, description: "The estimated Nitrogen (N) level in ppm." },
    estimatedPhosphorus: { type: Type.NUMBER, description: "The estimated Phosphorus (P) level in ppm." },
    estimatedPotassium: { type: Type.NUMBER, description: "The estimated Potassium (K) level in ppm." },
    overallHealthScore: { type: Type.NUMBER, description: "A score from 1-100 representing overall soil health." },
    fertilityStatus: { type: Type.STRING, enum: ["Poor", "Fair", "Good", "Excellent"], description: "A one-word status of soil fertility." },
    fertilityAnalysis: { type: Type.STRING, description: "A brief, 2-3 sentence analysis of the soil's fertility based on estimated values and visual cues." },
    microbialActivityScore: { type: Type.NUMBER, description: "A score from 1-10 indicating the predicted level of microbial activity." },
    microbialHealthPrediction: { type: Type.STRING, description: "A 2-3 sentence prediction of microbial health and recovery potential." },
    pesticidePollutionScore: { type: Type.NUMBER, description: "A score from 1-10 indicating the level of pesticide pollution (1=low, 10=high) based on visual evidence." },
    pesticideAnalysis: { type: Type.STRING, description: "A brief, 2-3 sentence analysis of pesticide pollution based on the image." },
    fertilizerOveruseScore: { type: Type.NUMBER, description: "A score from 1-10 indicating the level of fertilizer overuse (1=low, 10=high) based on visual evidence." },
    fertilizerAnalysis: { type: Type.STRING, description: "A brief, 2-3 sentence analysis of fertilizer overuse based on the image." },
    recommendations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "A short, actionable title for the recommendation." },
          description: { type: Type.STRING, description: "A detailed description of the recommendation, written in simple, non-technical English." },
          priority: { type: Type.STRING, enum: ["High", "Medium", "Low"], description: "The priority level of the recommendation." },
        },
        required: ["title", "description", "priority"],
      },
    },
  },
  required: [
    "estimatedPh", "estimatedMoisture", "estimatedTemperature",
    "estimatedNitrogen", "estimatedPhosphorus", "estimatedPotassium",
    "overallHealthScore", "fertilityStatus", "fertilityAnalysis", 
    "microbialActivityScore", "microbialHealthPrediction",
    "pesticidePollutionScore", "pesticideAnalysis",
    "fertilizerOveruseScore", "fertilizerAnalysis",
    "recommendations"
  ],
};

interface ImagePart {
  inlineData: {
    data: string;
    mimeType: string;
  }
}

export const analyzeSoilData = async (image: ImagePart): Promise<AnalysisReport> => {
  const textPrompt = `
    You are an expert soil scientist and agricultural AI assistant. Your task is to analyze the provided soil image and act as a virtual sensor.
    
    1.  **Estimate Metrics:** From this image, you MUST estimate the following soil parameters:
        *   pH level (range 0-14)
        *   Moisture content (in %)
        *   Temperature (in °C)
        *   Nitrogen (N) level (in ppm)
        *   Phosphorus (P) level (in ppm)
        *   Potassium (K) level (in ppm)

    2.  **Generate Report:** Using these estimated values and other visual cues from the image (e.g., color, texture, structure, signs of organic matter, or contaminants), generate a comprehensive soil health analysis report.

    3.  **Simplify Recommendations:** It is crucial that the recommendations you provide are written in simple, clear, and non-technical English. Assume the reader is an average person, farmer, or gardener who may not have a scientific background. Avoid jargon and explain suggestions in a practical, easy-to-follow manner. For example, instead of "apply a calcareous amendment," say "add lime to your soil."
    
    Provide your response in a single JSON object that includes both your estimations and the full analysis report, conforming to the provided schema.
  `;
  
  const contents = { parts: [{ text: textPrompt }, image] };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
      config: {
        systemInstruction: "You are an expert soil scientist AI. Your role is to analyze a soil image, estimate its key properties (pH, moisture, temp, NPK), and then provide a detailed health report with actionable insights for farmers. All recommendations must be written in simple, easy-to-understand language suitable for someone without a technical background. Provide your response in JSON format.",
        responseMimeType: "application/json",
        responseSchema,
      },
    });
    
    const jsonText = response.text.trim();
    const parsedData = JSON.parse(jsonText);
    return parsedData as AnalysisReport;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get analysis from AI. Please check your API key and try again.");
  }
};