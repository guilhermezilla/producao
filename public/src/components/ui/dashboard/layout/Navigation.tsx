import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  List, 
  LogOut,
  Factory,
  Upload,
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/ThemeProvider";

const navigationItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Lista de Corte", href: "/cutting-list", icon: List },
  { name: "Usuários", href: "/users", icon: Users },
  { name: "Upload de Dados", href: "/upload", icon: Upload },
  { name: "Configurações", href: "/settings", icon: Settings },
];

interface NavigationProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export const Navigation = ({ isCollapsed, onToggleCollapse }: NavigationProps) => {
  const location = useLocation();
  const [user] = useState({ name: "Admin", role: "Administrador" });
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className={cn(
      "flex h-screen flex-col bg-sidebar-background border-r border-sidebar-border transition-all duration-300",
      isCollapsed ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        <div className="flex items-center">
          <Factory className={cn("h-8 w-8 text-primary", isCollapsed ? "" : "mr-3")} />
          {!isCollapsed && <h1 className="text-xl font-bold text-sidebar-foreground">SCADA Steel</h1>}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleCollapse}
          className="text-sidebar-foreground hover:bg-sidebar-accent border border-sidebar-border"
          title={isCollapsed ? "Expandir menu" : "Recolher menu"}
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.href;

          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                "flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-colors relative group",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
              title={isCollapsed ? item.name : undefined}
            >
              <Icon className={cn("h-5 w-5", isCollapsed ? "mx-auto" : "mr-3")} />
              {!isCollapsed && item.name}
              {isCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-sidebar-foreground text-sidebar-background text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                  {item.name}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Controls */}
      <div className="border-t border-sidebar-border p-4 space-y-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleTheme}
          className={cn(
            "w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent",
            isCollapsed && "justify-center"
          )}
          title={isCollapsed ? "Alternar tema" : undefined}
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          {!isCollapsed && (theme === "dark" ? "Modo Claro" : "Modo Escuro")}
        </Button>
      </div>

      {/* User Info */}
      <div className="border-t border-sidebar-border p-4">
        <div className={cn("flex items-center", isCollapsed && "justify-center")}>
          {!isCollapsed && (
            <div className="flex-1">
              <p className="text-sm font-medium text-sidebar-foreground">{user.name}</p>
              <p className="text-xs text-sidebar-foreground/60">{user.role}</p>
            </div>
          )}
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-sidebar-foreground hover:bg-sidebar-accent"
            title={isCollapsed ? "Sair" : undefined}
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};