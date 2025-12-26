import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/not-found";

type ServiceType = "netflix" | "duolingo" | "ufc" | "disney";

function Router() {
  const [activeService, setActiveService] = useState<ServiceType>("netflix");

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar activeService={activeService} onServiceChange={setActiveService} />
        <main className="flex-1 overflow-x-hidden">
          <Switch>
            <Route path="/">
              <Dashboard activeService={activeService} setActiveService={setActiveService} />
            </Route>
            <Route component={NotFound} />
          </Switch>
        </main>
      </div>
    </SidebarProvider>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
