
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { SoilData } from '../types';

interface SoilHistoryChartProps {
  data: SoilData[];
}

const SoilHistoryChart: React.FC<SoilHistoryChartProps> = ({ data }) => {
  const formattedData = data.map(d => ({ ...d, name: `Sample #${d.id}` }));

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mt-8">
       <h3 className="text-xl font-bold text-gray-800 mb-4">Soil Health History</h3>
      <div style={{ width: '100%', height: 400 }}>
        <ResponsiveContainer>
          <LineChart
            data={formattedData}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Line yAxisId="left" type="monotone" dataKey="ph" name="pH" stroke="#8884d8" activeDot={{ r: 8 }} />
            <Line yAxisId="left" type="monotone" dataKey="moisture" name="Moisture (%)" stroke="#82ca9d" />
            <Line yAxisId="left" type="monotone" dataKey="temperature" name="Temp (°C)" stroke="#ffc658" />
            <Line yAxisId="right" type="monotone" dataKey="nitrogen" name="Nitrogen (ppm)" stroke="#ff7300" />
            <Line yAxisId="right" type="monotone" dataKey="phosphorus" name="Phosphorus (ppm)" stroke="#387908" />
            <Line yAxisId="right" type="monotone" dataKey="potassium" name="Potassium (ppm)" stroke="#d0ed57" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SoilHistoryChart;
