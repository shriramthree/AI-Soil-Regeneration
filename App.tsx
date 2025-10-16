import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import MetricCard from './components/MetricCard';
import DataInputForm from './components/DataInputForm';
import AnalysisResult from './components/AnalysisResult';
import SoilHistoryChart from './components/SoilHistoryChart';
import Loader from './components/Loader';
import { analyzeSoilData } from './services/geminiService';
import { SoilData, AnalysisReport } from './types';

// Helper function to convert a File object to a base64 string
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = error => reject(error);
  });
};

const App: React.FC = () => {
  const [currentSoilData, setCurrentSoilData] = useState<SoilData | null>(null);
  const [soilHistory, setSoilHistory] = useState<SoilData[]>([]);
  const [analysisReport, setAnalysisReport] = useState<AnalysisReport | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const handleAnalysis = useCallback(async () => {
    if (!selectedImage) {
      setError("Please select an image first.");
      return;
    }
    setIsAnalyzing(true);
    setError(null);
    setAnalysisReport(null);
    setCurrentSoilData(null);

    try {
      const base64Data = await fileToBase64(selectedImage);
      const imagePart = {
        inlineData: {
          data: base64Data,
          mimeType: selectedImage.type,
        },
      };
      
      const report = await analyzeSoilData(imagePart);
      setAnalysisReport(report);
      
      const newSoilData: SoilData = {
          id: soilHistory.length + 1,
          ph: report.estimatedPh,
          moisture: report.estimatedMoisture,
          temperature: report.estimatedTemperature,
          nitrogen: report.estimatedNitrogen,
          phosphorus: report.estimatedPhosphorus,
          potassium: report.estimatedPotassium,
      };

      setCurrentSoilData(newSoilData);
      setSoilHistory(prev => [...prev, newSoilData]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsAnalyzing(false);
    }
  }, [selectedImage, soilHistory.length]);

  const ThermometerIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.5 3.5a2.5 2.5 0 01-1 4.33V17.5a3.5 3.5 0 11-7 0V7.83a2.5 2.5 0 11-1-4.33" /></svg>);
  const PhIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="14" fontWeight="bold" fill="white">pH</text></svg>);
  const MoistureIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a5 5 0 01-5-5V9a5 5 0 015-5h10a5 5 0 015 5v4a5 5 0 01-5 5z" /></svg>);
  const NpkIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.5 16h13M8 8v11m4-11v11m4-11v11M3 5h18v3H3z" /></svg>);

  return (
    <div className="min-h-screen bg-slate-100 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
                <DataInputForm 
                    onSubmit={handleAnalysis} 
                    isAnalyzing={isAnalyzing} 
                    onImageSelect={setSelectedImage}
                />
            </div>

            <div className="lg:col-span-2">
                {currentSoilData && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <MetricCard icon={<PhIcon />} label="Est. pH Level" value={currentSoilData.ph} unit="" colorClass="bg-purple-500" />
                        <MetricCard icon={<MoistureIcon />} label="Est. Moisture" value={currentSoilData.moisture} unit="%" colorClass="bg-blue-500" />
                        <MetricCard icon={<ThermometerIcon />} label="Est. Temperature" value={currentSoilData.temperature} unit="°C" colorClass="bg-orange-500" />
                        <MetricCard icon={<NpkIcon />} label="Est. NPK" value={`${currentSoilData.nitrogen}/${currentSoilData.phosphorus}/${currentSoilData.potassium}`} unit="ppm" colorClass="bg-green-600" />
                    </div>
                )}

                {isAnalyzing ? (
                    <div className="mt-8"><Loader message="Analyzing soil image with AI..." /></div>
                ) : error ? (
                    <div className="mt-8 bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg shadow-md" role="alert">
                        <p className="font-bold">Analysis Failed</p>
                        <p>{error}</p>
                    </div>
                ) : analysisReport ? (
                    <AnalysisResult report={analysisReport} />
                ) : (
                    <div className="mt-8 p-8 bg-white rounded-xl shadow-lg text-center">
                        <h2 className="text-2xl font-bold text-gray-800">Welcome!</h2>
                        <p className="mt-2 text-gray-600">Upload a soil image and our AI will perform a detailed health analysis, estimate key metrics, and provide regeneration recommendations.</p>
                    </div>
                )}
            </div>
        </div>
        
        {soilHistory.length > 0 && <SoilHistoryChart data={soilHistory} />}

      </main>
    </div>
  );
};

export default App;
