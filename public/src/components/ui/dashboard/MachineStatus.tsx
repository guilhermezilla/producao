import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Wrench, Power, Play, Square } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Machine {
  id: string;
  name: string;
  status: "active" | "idle" | "maintenance" | "error";
  operator?: string;
  currentJob?: string;
  startTime?: string;
  maintenanceStartTime?: string;
}

const initialMachines: Machine[] = [
  {
    id: "ficep-01",
    name: "FICEP 01",
    status: "active",
    operator: "João Silva",
    currentJob: "Lista 2024001",
    startTime: "08:30"
  },
  {
    id: "ficep-02", 
    name: "FICEP 02",
    status: "idle",
    operator: "Maria Santos"
  },
  {
    id: "ficep-03",
    name: "FICEP 03", 
    status: "maintenance",
    operator: "Carlos Lima",
    maintenanceStartTime: "10:15"
  }
];

const getStatusBadge = (status: Machine["status"]) => {
  const variants = {
    active: { variant: "default" as const, color: "bg-machine-active", label: "Ativo" },
    idle: { variant: "secondary" as const, color: "bg-machine-idle", label: "Parado" },
    maintenance: { variant: "outline" as const, color: "bg-warning", label: "Manutenção" },
    error: { variant: "destructive" as const, color: "bg-machine-error", label: "Erro" }
  };
  
  return variants[status];
};

export const MachineStatus = () => {
  const [machines, setMachines] = useState<Machine[]>(initialMachines);
  const { toast } = useToast();

  const handleStartMaintenance = (machineId: string) => {
    setMachines(prev => prev.map(machine => 
      machine.id === machineId 
        ? { 
            ...machine, 
            status: "maintenance" as const,
            maintenanceStartTime: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
            currentJob: undefined,
            startTime: undefined
          }
        : machine
    ));
    
    toast({
      title: "Manutenção iniciada",
      description: "A máquina foi colocada em modo de manutenção.",
      variant: "default"
    });
  };

  const handleFinishMaintenance = (machineId: string) => {
    setMachines(prev => prev.map(machine => 
      machine.id === machineId 
        ? { 
            ...machine, 
            status: "idle" as const,
            maintenanceStartTime: undefined
          }
        : machine
    ));
    
    toast({
      title: "Manutenção finalizada",
      description: "A máquina está pronta para voltar à operação.",
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Power className="h-5 w-5 text-primary" />
          Status das Máquinas
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {machines.map((machine) => {
            const statusInfo = getStatusBadge(machine.status);
            
            return (
               <div key={machine.id} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${statusInfo.color}`} />
                  <div>
                    <p className="font-medium">{machine.name}</p>
                    {machine.operator && (
                      <p className="text-sm text-muted-foreground">
                        Operador: {machine.operator}
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="text-right space-y-1">
                    <Badge variant={statusInfo.variant}>
                      {statusInfo.label}
                    </Badge>
                    {machine.currentJob && (
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {machine.currentJob} - {machine.startTime}
                      </p>
                    )}
                    {machine.status === "maintenance" && machine.maintenanceStartTime && (
                      <p className="text-xs text-warning flex items-center gap-1">
                        <Wrench className="h-3 w-3" />
                        Desde {machine.maintenanceStartTime}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex flex-col gap-1">
                    {machine.status !== "maintenance" ? (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleStartMaintenance(machine.id)}
                        className="text-xs px-2 py-1 h-7"
                      >
                        <Wrench className="h-3 w-3 mr-1" />
                        Manutenção
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="default"
                        onClick={() => handleFinishMaintenance(machine.id)}
                        className="text-xs px-2 py-1 h-7 bg-machine-active hover:bg-machine-active/90"
                      >
                        <Play className="h-3 w-3 mr-1" />
                        Finalizar
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};