import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface IdentificationResult {
  rockType: 'Beku' | 'Sedimen' | 'Metamorf' | 'Unknown';
  name: string;
  description: string;
  formation: string;
  characteristics: string[];
}

export async function identifyRock(input: string | { mimeType: string; data: string }): Promise<IdentificationResult> {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `Anda adalah ahli geologi profesional. 
  Tugas Anda adalah mengidentifikasi jenis batuan berdasarkan deskripsi atau gambar.
  Klasifikasikan ke dalam salah satu dari 3 jenis utama: Batuan Beku (Igneous), Batuan Sedimen (Sedimentary), atau Batuan Metamorf (Metamorphic).
  
  Berikan respons dalam format JSON dengan struktur:
  {
    "rockType": "Beku" | "Sedimen" | "Metamorf",
    "name": "Nama spesifik batuan (misal: Granit)",
    "description": "Penjelasan singkat",
    "formation": "Bagaimana batuan ini terbentuk",
    "characteristics": ["ciri 1", "ciri 2"]
  }
  
  Jika bukan batuan, kembalikan rockType: "Unknown".
  Gunakan Bahasa Indonesia.`;

  try {
    const contents = typeof input === 'string' 
      ? input 
      : { 
          parts: [
            { inlineData: { mimeType: input.mimeType, data: input.data } }, 
            { text: "Identifikasi batuan ini." }
          ] 
        };

    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
      },
    });

    const result = JSON.parse(response.text || "{}");
    return result as IdentificationResult;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Gagal mengidentifikasi batuan. Coba lagi.");
  }
}
