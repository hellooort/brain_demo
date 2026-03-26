'use client';

import { PointHistoryEntry } from '@/lib/types';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, ComposedChart, Area,
} from 'recharts';

interface PointChartProps {
  data: PointHistoryEntry[];
  title?: string;
}

export default function PointChart({ data, title = 'SCL포인트' }: PointChartProps) {
  const chartData = data.map(entry => ({
    date: formatDate(entry.date),
    획득포인트: entry.pointsEarned,
    누적포인트: entry.cumulative,
  }));

  return (
    <div className="bg-gray-800 rounded-xl p-4">
      <h3 className="text-white font-bold text-center mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={250}>
        <ComposedChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#444" />
          <XAxis dataKey="date" stroke="#aaa" fontSize={11} />
          <YAxis yAxisId="left" stroke="#aaa" fontSize={11} />
          <YAxis yAxisId="right" orientation="right" stroke="#aaa" fontSize={11} />
          <Tooltip
            contentStyle={{ backgroundColor: '#2a2a3e', border: '1px solid #555', borderRadius: '8px' }}
            labelStyle={{ color: '#fff' }}
          />
          <Legend />
          <Bar yAxisId="left" dataKey="획득포인트" fill="#4f8ef7" radius={[4, 4, 0, 0]} />
          <Line yAxisId="right" type="monotone" dataKey="누적포인트" stroke="#f5a623" strokeWidth={2} dot={{ fill: '#f5a623' }} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getFullYear() % 100}년${d.getMonth() + 1}월`;
}
