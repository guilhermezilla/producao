import { useState } from "react";
import { Navigation } from "./Navigation";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className="flex h-screen bg-background">
      <Navigation isCollapsed={isCollapsed} onToggleCollapse={toggleCollapse} />
      <main className="flex-1 overflow-auto p-6">
        {children}
      </main>
    </div>
  );
};