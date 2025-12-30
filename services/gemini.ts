
// Import Type for responseSchema and GoogleGenAI for core functionality
import { GoogleGenAI, Type } from "@google/genai";
import { RevenueRecord, CompMapping } from "../types";
import { COMP_LIBRARY, getSeason } from "../constants";

export interface EnrichedSale extends Partial<RevenueRecord> {}

export class GeminiService {
  private getAI() {
    // API key must be obtained exclusively from process.env.API_KEY
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  private decodeChannel(raw: any): string {
    const str = String(raw).trim();
    const num = Number(str);
    switch (num) {
      case 1:  return 'VRBO';
      case 5:  return 'Website';
      case 6:  return 'Repeat Guest';
      case 12: return 'Expedia';
      case 13: return 'Booking.com';
      case 14: return 'Airbnb';
      case 15: return 'Marriott';
      default:
        return isNaN(num) ? str : `Channel ${num}`;
    }
  }

  async parseDailySales(rawText: string): Promise<EnrichedSale[]> {
    const ai = this.getAI();
    const compLibraryStr = JSON.stringify(COMP_LIBRARY);

    // Using responseSchema for robust JSON extraction as recommended
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        You are a KBM Resorts Revenue Data Entry bot.
        TASK: Parse the following PMS sales data into a structured JSON array for our spreadsheet.
        
        MAPPING DATA:
        ${compLibraryStr}
        
        RULES:
        1. Parse: Revenue, Property ID, Location (usually Park City or Hawaii), Dates.
        2. Channel Decoding: 1=VRBO, 5=Website, 6=Repeat, 12=Expedia, 13=Booking.com, 14=Airbnb, 15=Marriott.
        3. Rate Bucket: Look up the Property ID in the Comp Library. If found, use that bucket.
        4. Booking Window: Calculate the days between TODAY and the Arrival Date.
        5. RETURN ONLY A JSON ARRAY.
        
        INPUT:
        ${rawText}
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              revenue: { type: Type.NUMBER },
              saleDate: { type: Type.STRING },
              location: { type: Type.STRING },
              resort: { type: Type.STRING },
              property: { type: Type.STRING },
              arrival: { type: Type.STRING },
              departure: { type: Type.STRING },
              bookingSource: { type: Type.STRING },
              rateBucket: { type: Type.STRING }
            },
            required: ["revenue", "saleDate", "location", "property", "arrival", "departure"]
          }
        }
      }
    });

    try {
      // Access text property directly (do not call as method)
      const parsed = JSON.parse(response.text || "[]");
      const today = new Date();

      return parsed.map((item: any) => {
        const arrival = item.arrival || '';
        const departure = item.departure || '';
        const loc = item.location || 'Park City';
        const los = this.calculateLOS(arrival, departure);
        
        const arrDate = new Date(arrival);
        const win = Math.max(0, Math.ceil((arrDate.getTime() - today.getTime()) / (1000 * 3600 * 24)));

        return {
          ...item,
          id: Math.random().toString(36).substr(2, 9),
          los: los,
          kbmAdr: item.revenue / los || 0,
          kbmOcc: 0,
          compOcc: 0,
          bookingWindow: win,
          arrivalSeason: getSeason(arrival, loc),
          departureSeason: getSeason(departure, loc),
          channels: {}
        };
      });
    } catch (e) {
      console.error("Parse Error:", e);
      return [];
    }
  }

  private calculateLOS(start: string, end: string): number {
    if (!start || !end) return 1;
    const s = new Date(start);
    const e = new Date(end);
    const diff = e.getTime() - s.getTime();
    return Math.max(1, Math.ceil(diff / (1000 * 3600 * 24)));
  }

  // Added checkCompStatus method to fix missing property error in CompManager.tsx
  async checkCompStatus(item: CompMapping): Promise<{ name: string; status: string }[]> {
    const ai = this.getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        Analyze the current market status of these vacation rental competitors/listings: ${item.comps.join(', ')}.
        Determine if they are 'active', 'dead' (listing removed), or 'moved' (different management).
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              status: { 
                type: Type.STRING, 
                description: "The status of the listing: 'active', 'dead', or 'moved'." 
              }
            },
            required: ["name", "status"]
          }
        }
      }
    });

    try {
      return JSON.parse(response.text || "[]");
    } catch (e) {
      console.error("Comp Status Check Error:", e);
      return item.comps.map(c => ({ name: c, status: 'unknown' }));
    }
  }

  async analyzeRevenueGap(records: RevenueRecord[]): Promise<string> {
    const ai = this.getAI();
    const dataStr = records.slice(0, 5).map(r => `Prop: ${r.property}, KBM ADR: $${r.kbmAdr}, Season: ${r.arrivalSeason}`).join('\n');
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Review KBM performance for current seasons. Brief recommendations:\n${dataStr}`,
    });
    // Accessing text property directly
    return response.text || "Performance analysis updated.";
  }
}

export const geminiService = new GeminiService();
