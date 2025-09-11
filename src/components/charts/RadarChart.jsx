import React from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, ResponsiveContainer } from 'recharts';

const RadarChartComponent = () => {
  // Default data - will be overridden by props
  const defaultData = [
    { subject: 'Speed', A: 80, B: 60 },
    { subject: 'Quality', A: 95, B: 90 },
    { subject: 'Support', A: 50, B: 85 },
    { subject: 'Features', A: 85, B: 65 },
    { subject: 'UX', A: 90, B: 79 },
    { subject: 'Stability', A: 70, B: 60 },
  ];

  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={defaultData}>
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" />
          <PolarRadiusAxis angle={30} domain={[0, 100]} />
          <Radar
            name="Current Period"
            dataKey="A"
            stroke="#8884d8"
            fill="#8884d8"
            fillOpacity={0.6}
          />
          <Radar
            name="Previous Period"
            dataKey="B"
            stroke="#82ca9d"
            fill="#82ca9d"
            fillOpacity={0.6}
          />
          <Legend />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RadarChartComponent;