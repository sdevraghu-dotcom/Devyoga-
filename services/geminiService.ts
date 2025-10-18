import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generatePoseDescription = async (poseName: string): Promise<string> => {
  const prompt = `
    You are an expert yoga instructor.
    Provide a concise, encouraging, and clear step-by-step guide for performing the "${poseName}" yoga pose.
    Structure your response with the following sections:
    1.  **Introduction:** A brief, one-sentence overview of the pose and its main benefit.
    2.  **Step-by-Step Instructions:** A numbered list of clear, actionable steps. Focus on proper alignment, body mechanics, and where to direct gaze (drishti).
    3.  **Breathing:** A short instruction on how to breathe during the pose (e.g., "Inhale as you lengthen, exhale as you deepen the stretch.").
    4.  **Beginner's Tip:** One helpful tip for those new to the pose.

    Keep the language simple and accessible. Do not use markdown formatting like headings (#) or bolding (**). Just use plain text with line breaks.
    `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating content:", error);
    return "Could not generate instructions for this pose at the moment. Please try again later.";
  }
};

export const generatePoseImage = async (poseName: string): Promise<string> => {
  try {
    const prompt = `A visually stunning, artistic representation of the yoga pose "${poseName}". The style should be a holographic or ethereal light sculpture of a person in the pose, set against a dark, minimalist background with subtle ambient lighting. Focus on the form and flow of the pose. No text or watermarks.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
          responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64ImageBytes: string = part.inlineData.data;
        return `data:image/png;base64,${base64ImageBytes}`;
      }
    }
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Error generating image:", error);
    throw new Error("Could not generate image for this pose.");
  }
};
