import { MetricCard } from "@/components/dashboard/MetricCard";
import { MachineStatus } from "@/components/dashboard/MachineStatus";
import { ProductionChart } from "@/components/dashboard/ProductionChart";
import { MonthlyProductionChart } from "@/components/dashboard/MonthlyProductionChart";
import { MachineProductionChart } from "@/components/dashboard/MachineProductionChart";
import { MaintenanceChart } from "@/components/dashboard/MaintenanceChart";
import { 
  Package, 
  Users, 
  Clock, 
  TrendingUp,
  Activity
} from "lucide-react";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard SCADA</h1>
        <p className="text-muted-foreground">
          Monitoramento em tempo real da produção metalúrgica
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Produção Hoje"
          value="156.8 t"
          change="+12% vs ontem"
          icon={Package}
          variant="success"
        />
        <MetricCard
          title="Máquinas Ativas"
          value="2/3"
          change="1 em manutenção"
          icon={Activity}
          variant="warning"
        />
        <MetricCard
          title="Operadores Ativos"
          value="3"
          change="Turno matutino"
          icon={Users}
        />
        <MetricCard
          title="Tempo Médio/Corte"
          value="4.2 min"
          change="-8% vs média"
          icon={Clock}
          variant="success"
        />
      </div>

      {/* Charts and Status */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ProductionChart />
        <MachineProductionChart />
        <MachineStatus />
      </div>

      {/* Monthly Production Chart */}
      <div className="grid gap-6">
        <MonthlyProductionChart />
      </div>

      {/* Maintenance Charts */}
      <MaintenanceChart />

      {/* Recent Activity */}
      <div className="grid gap-6">
        <div className="rounded-lg border bg-card p-6">
          <h3 className="text-lg font-semibold mb-4">Atividade Recente</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div>
                <p className="font-medium">Lista 2024001 - Finalizada</p>
                <p className="text-sm text-muted-foreground">João Silva - FICEP 01</p>
              </div>
              <span className="text-xs text-muted-foreground">há 5 min</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div>
                <p className="font-medium">FICEP 03 - Manutenção Iniciada</p>
                <p className="text-sm text-muted-foreground">Carlos Lima</p>
              </div>
              <span className="text-xs text-muted-foreground">há 15 min</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div>
                <p className="font-medium">Lista 2024002 - Iniciada</p>
                <p className="text-sm text-muted-foreground">Maria Santos - FICEP 02</p>
              </div>
              <span className="text-xs text-muted-foreground">há 32 min</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}