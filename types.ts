export interface SoilData {
  id: number;
  ph: number;
  moisture: number;
  temperature: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
}

export interface Recommendation {
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
}

export interface AnalysisReport {
  estimatedPh: number;
  estimatedMoisture: number;
  estimatedTemperature: number;
  estimatedNitrogen: number;
  estimatedPhosphorus: number;
  estimatedPotassium: number;
  overallHealthScore: number;
  fertilityStatus: 'Poor' | 'Fair' | 'Good' | 'Excellent';
  fertilityAnalysis: string;
  microbialActivityScore: number;
  microbialHealthPrediction: string;
  pesticidePollutionScore: number;
  pesticideAnalysis: string;
  fertilizerOveruseScore: number;
  fertilizerAnalysis: string;
  recommendations: Recommendation[];
}
