import { Card, CardContent, CardHeader, CardTitle } from "./ui/Card";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function TrendChart({ data }: { data: any[] }) {
  return (
    <Card className="col-span-full lg:col-span-3">
      <CardHeader>
        <CardTitle className="text-xl">Traffic & AI Visibility Trends</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#020D20" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#020D20" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorAi" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#CB9764" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#CB9764" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="name" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#020D20', opacity: 0.5, fontSize: 12 }}
                dy={10}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#020D20', opacity: 0.5, fontSize: 12 }}
                tickFormatter={(val) => `${val / 1000}k`}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(2, 13, 32, 0.08)' }}
              />
              <Area 
                type="monotone" 
                dataKey="traffic" 
                stroke="#020D20" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorTraffic)" 
              />
              <Area 
                type="monotone" 
                dataKey="ai" 
                stroke="#CB9764" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorAi)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
