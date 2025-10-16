import React from 'react';
import { AnalysisReport, Recommendation } from '../types';

const getPriorityPillClass = (priority: Recommendation['priority']) => {
  switch (priority) {
    case 'High': return 'bg-red-100 text-red-800';
    case 'Medium': return 'bg-yellow-100 text-yellow-800';
    case 'Low': return 'bg-blue-100 text-blue-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getScoreColor = (score: number) => {
    if (score < 40) return 'text-red-500';
    if (score < 75) return 'text-yellow-500';
    return 'text-green-500';
};

interface AnalysisResultProps {
  report: AnalysisReport;
}

const AnalysisResult: React.FC<AnalysisResultProps> = ({ report }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mt-8">
      <h3 className="text-xl font-bold text-gray-800 mb-4">AI Analysis Report</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6 text-center">
        <div className="bg-slate-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500 font-medium">Overall Health</p>
            <p className={`text-4xl font-bold ${getScoreColor(report.overallHealthScore)}`}>{report.overallHealthScore}/100</p>
        </div>
        <div className="bg-slate-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500 font-medium">Fertility Status</p>
            <p className={`text-4xl font-bold ${getScoreColor(report.overallHealthScore)}`}>{report.fertilityStatus}</p>
        </div>
        <div className="bg-slate-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500 font-medium">Microbial Activity</p>
            <p className={`text-4xl font-bold ${getScoreColor(report.microbialActivityScore*10)}`}>{report.microbialActivityScore}/10</p>
        </div>
        <div className="bg-slate-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500 font-medium">Pesticide Score</p>
            <p className={`text-4xl font-bold ${getScoreColor(100 - (report.pesticidePollutionScore-1) * 100/9)}`}>{report.pesticidePollutionScore}/10</p>
            <p className="text-xs text-gray-400 font-medium">(Low is good)</p>
        </div>
        <div className="bg-slate-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500 font-medium">Fertilizer Score</p>
            <p className={`text-4xl font-bold ${getScoreColor(100 - (report.fertilizerOveruseScore-1) * 100/9)}`}>{report.fertilizerOveruseScore}/10</p>
            <p className="text-xs text-gray-400 font-medium">(Low is good)</p>
        </div>
      </div>
      
      <div className="border border-gray-200 p-4 rounded-lg bg-green-50/50 mb-6">
        <h4 className="font-semibold text-gray-700 mb-2">AI Estimated Values (from Image)</h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 text-sm text-center">
            <div className="bg-white p-2 rounded"><span className="font-medium text-gray-500 block">pH</span> {report.estimatedPh}</div>
            <div className="bg-white p-2 rounded"><span className="font-medium text-gray-500 block">Moisture</span> {report.estimatedMoisture}%</div>
            <div className="bg-white p-2 rounded"><span className="font-medium text-gray-500 block">Temp</span> {report.estimatedTemperature}°C</div>
            <div className="bg-white p-2 rounded"><span className="font-medium text-gray-500 block">Nitrogen</span> {report.estimatedNitrogen} ppm</div>
            <div className="bg-white p-2 rounded"><span className="font-medium text-gray-500 block">Phosphorus</span> {report.estimatedPhosphorus} ppm</div>
            <div className="bg-white p-2 rounded"><span className="font-medium text-gray-500 block">Potassium</span> {report.estimatedPotassium} ppm</div>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <h4 className="font-semibold text-gray-700">Fertility Analysis</h4>
          <p className="text-gray-600">{report.fertilityAnalysis}</p>
        </div>
        <div>
          <h4 className="font-semibold text-gray-700">Microbial Health Prediction</h4>
          <p className="text-gray-600">{report.microbialHealthPrediction}</p>
        </div>
        <div>
          <h4 className="font-semibold text-gray-700">Pollution Assessment</h4>
          <p className="text-gray-600 mt-1"><span className="font-medium">Pesticide Impact:</span> {report.pesticideAnalysis}</p>
          <p className="text-gray-600 mt-1"><span className="font-medium">Fertilizer Impact:</span> {report.fertilizerAnalysis}</p>
        </div>
      </div>
      
      <div>
        <h4 className="font-semibold text-gray-700 mb-2">Recommendations for Regeneration</h4>
        <div className="space-y-3">
          {report.recommendations.map((rec, index) => (
            <div key={index} className="border border-gray-200 p-4 rounded-lg bg-gray-50">
              <div className="flex justify-between items-start">
                  <h5 className="font-bold text-gray-800">{rec.title}</h5>
                  <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${getPriorityPillClass(rec.priority)}`}>
                      {rec.priority}
                  </span>
              </div>
              <p className="text-gray-600 mt-1">{rec.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnalysisResult;
