import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { Wrench, Clock } from "lucide-react";

const maintenanceTimeData = [
  { machine: "FICEP 01", maintenance: 2.5, operation: 21.5 },
  { machine: "FICEP 02", maintenance: 4.2, operation: 19.8 },
  { machine: "FICEP 03", maintenance: 8.1, operation: 15.9 },
];

const maintenanceBreakdownData = [
  { name: "Operação", value: 75, fill: "hsl(var(--machine-active))" },
  { name: "Manutenção", value: 18, fill: "hsl(var(--warning))" },
  { name: "Parado", value: 7, fill: "hsl(var(--muted))" },
];

export const MaintenanceChart = () => {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wrench className="h-5 w-5 text-warning" />
            Tempo em Manutenção (Horas/Dia)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={maintenanceTimeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="machine" />
              <YAxis />
              <Tooltip 
                formatter={(value, name) => [
                  `${value}h`,
                  name === "maintenance" ? "Manutenção" : "Operação"
                ]}
              />
              <Bar dataKey="operation" stackId="a" fill="hsl(var(--machine-active))" radius={[0, 0, 4, 4]} />
              <Bar dataKey="maintenance" stackId="a" fill="hsl(var(--warning))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            Distribuição de Tempo (Hoje)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={maintenanceBreakdownData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {maintenanceBreakdownData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value}%`, "Tempo"]} />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};