
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Competitor } from '../types';

interface MarketShareChartProps {
  competitors: Competitor[];
}

const COLORS = ['#4f46e5', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316', '#eab308'];

const MarketShareChart: React.FC<MarketShareChartProps> = ({ competitors }) => {
  const data = competitors.map(c => ({
    name: c.name,
    value: c.marketShare
  }));

  // Add "Others" segment if sum is less than 100
  const sum = data.reduce((acc, curr) => acc + curr.value, 0);
  if (sum < 100) {
    data.push({ name: 'Others', value: 100 - sum });
  }

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
          />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MarketShareChart;
