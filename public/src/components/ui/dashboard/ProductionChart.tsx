import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp } from "lucide-react";

const productionData = [
  { hour: "06:00", production: 12 },
  { hour: "07:00", production: 18 },
  { hour: "08:00", production: 25 },
  { hour: "09:00", production: 22 },
  { hour: "10:00", production: 28 },
  { hour: "11:00", production: 24 },
  { hour: "12:00", production: 15 },
  { hour: "13:00", production: 20 },
  { hour: "14:00", production: 26 },
  { hour: "15:00", production: 23 },
];

export const ProductionChart = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          Produção por Hora (Hoje)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={productionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="hour" />
            <YAxis />
            <Tooltip 
              formatter={(value) => [`${value} toneladas`, "Produção"]}
              labelFormatter={(label) => `Hora: ${label}`}
            />
            <Bar dataKey="production" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};