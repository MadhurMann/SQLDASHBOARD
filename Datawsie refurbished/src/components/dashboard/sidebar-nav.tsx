'use client';

import { 
  SidebarHeader, 
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton
} from '@/components/ui/sidebar';
import { useDashboardStore, type View } from '@/lib/store';
import { BarChart2, BrainCircuit, Database, FileText, Home } from 'lucide-react';

const navItems: { view: View; label: string; icon: React.ElementType }[] = [
  { view: 'overview', label: 'Overview', icon: Home },
  { view: 'llm', label: 'LLM Prompt', icon: BrainCircuit },
  { view: 'sql', label: 'SQL Query', icon: Database },
  { view: 'charts', label: 'Visualizations', icon: BarChart2 },
  { view: 'logs', label: 'Logs', icon: FileText },
];

export default function SidebarNav() {
  const { activeView, setActiveView } = useDashboardStore();

  const BrandIcon = () => (
    <svg 
      viewBox="0 0 24 24" 
      xmlns="http://www.w3.org/2000/svg" 
      fill="currentColor" 
      className="h-8 w-8 text-primary"
    >
      <path d="M17.22,16.27a.74.74,0,0,0-.53.22L13.2,19.23a.75.75,0,0,0,0,1.06l1,1a2.24,2.24,0,0,0,3.18,0l2.47-2.47a.75.75,0,0,0-1.06-1.06L16.73,20.2a.74.74,0,0,1-1.06,0l-1-1a.75.75,0,0,1,0-1.06L17.22,15.7a.75.75,0,0,0-.53-1.28A.74.74,0,0,0,17.22,16.27Z"/>
      <path d="M20.2,10.8a2.24,2.24,0,0,0-3.18,0L3.8,24A2.24,2.24,0,0,0,7,24L20.2,10.8Z" opacity="0.5"/>
      <path d="M19.14,2.47,9.35,12.26a.75.75,0,0,0,1.06,1.06L20.2,3.53A.75.75,0,0,0,20.2,2.47Z" opacity="0.5"/>
      <path d="M4.27,11.27,2.47,13.06a.75.75,0,0,0,0,1.06.74.74,0,0,0,1.06,0L5.32,12.33a.75.75,0,0,0-1.06-1.06Z"/>
      <path d="M11.7,2.47a.75.75,0,0,0-1.06,0L2.47,10.65a.75.75,0,0,0,1.06,1.06L11.7,3.53a.75.75,0,0,0,0-1.06Z" opacity="0.5"/>
      <path d="M12.77,6.77a.75.75,0,0,0-1.06,0L9.47,9,6.73,6.22a.75.75,0,0,0-1.06,1.06L8.41,10.06a.75.75,0,0,0,1.06,0L11.7,7.83l2.23,2.24a.75.75,0,0,0,1.06-1.06L12.77,6.77Z"/>
    </svg>
  );

  return (
    <>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
            <BrandIcon />
            <h1 className="text-xl font-bold">DataWise</h1>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.view}>
              <SidebarMenuButton
                onClick={() => setActiveView(item.view)}
                isActive={activeView === item.view}
                tooltip={item.label}
              >
                <item.icon />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
