
export interface RevenueRecord {
  id: string;
  revenue: number;
  saleDate: string;
  location: string;
  resort: string;
  property: string;
  los: number;
  arrival: string;
  departure: string;
  kbmAdr: number;
  bookingSource: string;
  kbmOcc: number;
  compUnit: string;
  compOcc: number;
  channels: {
    airbnb?: number;
    vrbo?: number;
    expedia?: number;
    booking?: number;
    hvmb?: number;
    website?: number;
  };
  rateBucket: string;
  bookingWindow: number;
  arrivalSeason: string;
  departureSeason: string;
}

export interface CompMapping {
  property: string;
  bucket: string;
  comps: string[];
}

export interface YieldInsight {
  property: string;
  recommendation: string;
  urgency: 'high' | 'medium' | 'low';
}

export interface Competitor {
  id: string;
  name: string;
  logo: string;
  tagline: string;
  url: string;
  headquarters: string;
  foundingYear: number;
  revenueEstimate: string;
  marketShare: number;
  features: Record<string, 'full' | 'partial' | 'none'>;
}

export interface FeatureDefinition {
  id: string;
  name: string;
  category: string;
}
