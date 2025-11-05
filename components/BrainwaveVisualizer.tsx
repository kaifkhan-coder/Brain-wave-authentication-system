
import React, { useState, useEffect } from 'react';
import { LineChart, Line, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

interface DataPoint {
  time: number;
  alpha: number;
  beta: number;
  theta: number;
}

const generateData = (time: number): DataPoint => ({
  time,
  alpha: Math.sin(time / 10) * 10 + Math.random() * 5 + 30,
  beta: Math.cos(time / 15) * 8 + Math.random() * 6 + 45,
  theta: Math.sin(time / 5 + Math.PI) * 12 + Math.random() * 4 + 20,
});

const BrainwaveVisualizer: React.FC = () => {
  const [data, setData] = useState<DataPoint[]>([]);

  useEffect(() => {
    const initialData: DataPoint[] = [];
    for (let i = 0; i < 50; i++) {
      initialData.push(generateData(i));
    }
    setData(initialData);

    const interval = setInterval(() => {
      setData(currentData => {
        const nextTime = (currentData[currentData.length - 1]?.time ?? 0) + 1;
        const newData = [...currentData.slice(1), generateData(nextTime)];
        return newData;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
        <YAxis domain={[0, 100]} hide />
        <Tooltip 
            contentStyle={{ 
                background: 'rgba(0, 20, 30, 0.8)', 
                borderColor: 'rgba(0, 255, 255, 0.3)',
                fontFamily: 'Orbitron, sans-serif'
            }}
            labelStyle={{ color: '#9ca3af' }}
            itemStyle={{ fontWeight: 'bold' }}
        />
        <Line
          type="monotone"
          dataKey="alpha"
          stroke="#06b6d4" // Cyan
          strokeWidth={2}
          dot={false}
          isAnimationActive={false}
          name="Alpha"
        />
        <Line
          type="monotone"
          dataKey="beta"
          stroke="#6366f1" // Indigo
          strokeWidth={2}
          dot={false}
          isAnimationActive={false}
          name="Beta"
        />
        <Line
          type="monotone"
          dataKey="theta"
          stroke="#a78bfa" // Violet
          strokeWidth={2}
          dot={false}
          isAnimationActive={false}
          name="Theta"
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default BrainwaveVisualizer;
