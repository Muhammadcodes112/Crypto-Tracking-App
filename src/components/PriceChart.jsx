import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function PriceChart({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <div style={{ width: '100%', height: 400 }}>
      <ResponsiveContainer>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#00f3ff" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis 
            dataKey="date" 
            tickFormatter={(str) => new Date(str).toLocaleDateString()}
            stroke="#666"
          />
          <YAxis 
            domain={['auto', 'auto']}
            tickFormatter={(number) => `$${number.toLocaleString()}`}
            stroke="#666"
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#161624', borderColor: '#333', color: '#fff' }}
            formatter={(value) => [`$${value.toLocaleString()}`, 'Price']}
            labelFormatter={(label) => new Date(label).toLocaleString()}
          />
          <Area 
            type="monotone" 
            dataKey="price" 
            stroke="#00f3ff" 
            fillOpacity={1} 
            fill="url(#colorPrice)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
