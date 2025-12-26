import { 
  Sidebar, 
  SidebarContent, 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarGroupLabel, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem,
  SidebarTrigger
} from "@/components/ui/sidebar";
import { Tv, Languages, Sword, PlayCircle } from "lucide-react";

type ServiceType = "netflix" | "duolingo" | "ufc" | "disney";

interface AppSidebarProps {
  activeService: ServiceType;
  onServiceChange: (service: ServiceType) => void;
}

export function AppSidebar({ activeService, onServiceChange }: AppSidebarProps) {
  const items = [
    { id: "netflix", title: "Netflix", icon: Tv, color: "text-[#E50914]" },
    { id: "duolingo", title: "Duolingo", icon: Languages, color: "text-[#58CC02]" },
    { id: "ufc", title: "UFC Pass", icon: Sword, color: "text-[#D20A0A]" },
    { id: "disney", title: "Disney+", icon: PlayCircle, color: "text-[#0063E5]" },
  ] as const;

  return (
    <Sidebar collapsible="icon" className="border-r">
      <SidebarContent>
        <SidebarGroup>
          <div className="flex items-center justify-between px-4 py-6">
            <SidebarGroupLabel className="text-xl font-black tracking-tight flex items-center gap-3">
              <span className="text-primary animate-pulse">●</span> CHECKER
            </SidebarGroupLabel>
            <SidebarTrigger className="lg:hidden" />
          </div>
          <SidebarGroupContent>
            <SidebarMenu className="px-2 space-y-1">
              {items.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton 
                    onClick={() => onServiceChange(item.id)}
                    isActive={activeService === item.id}
                    className="h-12 px-4 rounded-lg hover:bg-white/5 transition-all"
                  >
                    <item.icon className={`w-5 h-5 mr-3 ${item.color}`} />
                    <span className="font-bold text-base">{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
