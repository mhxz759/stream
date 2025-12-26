import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Trash2, Copy, Download, RefreshCw, Layers, Upload } from "lucide-react";
import { clsx } from "clsx";
import { useToast } from "@/hooks/use-toast";
import { useCheckAccount } from "@/hooks/use-check";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ServiceTabs } from "@/components/ServiceTabs";
import { StatsCard } from "@/components/StatsCard";
import { ResultRow } from "@/components/ResultRow";
import { CheckResult } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";

import { SidebarTrigger } from "@/components/ui/sidebar";

interface CheckItem {
  email: string;
  password?: string;
  status: "live" | "die" | "error";
  details?: any;
  message?: string;
  timestamp: number;
}

interface DashboardProps {
  activeService: "netflix" | "duolingo" | "ufc" | "disney";
  setActiveService: (service: "netflix" | "duolingo" | "ufc" | "disney") => void;
}

export default function Dashboard({ activeService, setActiveService }: DashboardProps) {
  const [input, setInput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<Record<"netflix" | "duolingo" | "ufc" | "disney", CheckItem[]>>({
    netflix: [],
    duolingo: [],
    ufc: [],
    disney: [],
  });
  const [progress, setProgress] = useState(0);
  const [totalToProcess, setTotalToProcess] = useState(0);
  const [processedCount, setProcessedCount] = useState(0);
  const [activeFilter, setActiveFilter] = useState<"all" | "live" | "die" | "error">("all");
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Stats
  const stats = {
    live: results[activeService].filter((r) => r.status === "live").length,
    die: results[activeService].filter((r) => r.status === "die").length,
    error: results[activeService].filter((r) => r.status === "error").length,
    total: results[activeService].length,
  };

  const filteredResults = results[activeService].filter(r => {
    if (activeFilter === "all") return true;
    return r.status === activeFilter;
  });

  const { toast } = useToast();
  const checkMutation = useCheckAccount();
  const shouldStopRef = useRef(false);

  // Stop handler
  const handleStop = () => {
    shouldStopRef.current = true;
    setIsRunning(false);
    toast({
      title: "Stopped",
      description: "Process halted by user.",
    });
  };

  // Start handler
  const handleStart = async () => {
    if (!input.trim()) {
      toast({
        variant: "destructive",
        title: "Empty Input",
        description: "Please paste your email:password combos first.",
      });
      return;
    }

    const lines = input.split("\n").filter((line) => line.includes(":") || line.includes("|"));
    if (lines.length === 0) {
      toast({
        variant: "destructive",
        title: "Invalid Format",
        description: "No valid EMAIL:PASSWORD lines found.",
      });
      return;
    }

    const serviceAtStart = activeService;
    setResults(prev => ({ ...prev, [serviceAtStart]: [] }));
    setIsRunning(true);
    shouldStopRef.current = false;
    setTotalToProcess(lines.length);
    setProcessedCount(0);
    setProgress(0);

    for (let i = 0; i < lines.length; i++) {
      if (shouldStopRef.current) break;

      const line = lines[i].trim();
      const delimiter = line.includes("|") ? "|" : ":";
      const [email, password] = line.split(delimiter);

      if (!email || !password) continue;

      try {
        const result = await checkMutation.mutateAsync({
          service: serviceAtStart as "netflix" | "duolingo" | "ufc" | "disney",
          email: email.trim(),
          password: password.trim(),
        });

        const newItem: CheckItem = {
          email: email.trim(),
          password: password.trim(),
          status: result.status,
          details: result.details,
          message: result.message,
          timestamp: Date.now(),
        };

        setResults((prev) => ({
          ...prev,
          [serviceAtStart]: [newItem, ...prev[serviceAtStart]]
        }));
      } catch (error) {
        const errorItem: CheckItem = {
          email: email.trim(),
          password: password.trim(),
          status: "error",
          message: "Network or Server Error",
          timestamp: Date.now(),
        };
        setResults((prev) => ({
          ...prev,
          [serviceAtStart]: [errorItem, ...prev[serviceAtStart]]
        }));
      }

      setProcessedCount(i + 1);
      setProgress(((i + 1) / lines.length) * 100);
      
      // Removed artificial delay to speed up checking
    }

    setIsRunning(false);
    if (!shouldStopRef.current) {
      toast({
        title: "Complete",
        description: `Checked ${lines.length} accounts.`,
      });
    }
  };

  const handleClear = () => {
    setInput("");
    setResults(prev => ({ ...prev, [activeService]: [] }));
    setProgress(0);
    setProcessedCount(0);
    setTotalToProcess(0);
    setActiveFilter("all");
    toast({ description: "Dashboard cleared." });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        setInput(content);
        toast({ title: "File Uploaded", description: "Combos loaded from file." });
      }
    };
    reader.readAsText(file);
    // Reset input
    e.target.value = "";
  };

  const copyLive = () => {
    const liveAccounts = results[activeService]
      .filter((r) => r.status === "live")
      .map((r) => {
        let text = `${r.email}:${r.password || '******'}`;
        if (r.details) text += ` | ${JSON.stringify(r.details)}`;
        return text;
      })
      .join("\n");
      
    if (!liveAccounts) {
      toast({ description: "No live accounts to copy.", variant: "destructive" });
      return;
    }

    navigator.clipboard.writeText(liveAccounts);
    toast({ title: "Copied!", description: `${stats.live} live accounts copied to clipboard.` });
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        
        {/* Header Section */}
        <header className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <h1 className="text-4xl font-display font-black tracking-tight flex items-center gap-3">
                <span className="text-primary animate-pulse">●</span> {activeService.toUpperCase()}
              </h1>
              <p className="text-muted-foreground">
                Advanced validator for {activeService}
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              <SidebarTrigger className="lg:hidden" />
              <ThemeToggle service={activeService as any} />
            </div>
          </div>

          {/* Top Controls for Mobile/Desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {!isRunning ? (
              <Button 
                onClick={handleStart} 
                className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-white shadow-lg h-12 text-lg font-bold tracking-wide"
              >
                <Play className="w-5 h-5 mr-2 fill-current" /> START
              </Button>
            ) : (
              <Button 
                onClick={handleStop} 
                variant="destructive"
                className="w-full h-12 text-lg font-bold tracking-wide"
              >
                <Pause className="w-5 h-5 mr-2 fill-current" /> STOP
              </Button>
            )}
            
            <Button 
              variant="secondary" 
              onClick={handleClear}
              disabled={isRunning}
              className="w-full h-12 font-medium"
            >
              <Trash2 className="w-4 h-4 mr-2" /> CLEAR
            </Button>

            <div className="relative">
              <input 
                type="file" 
                accept=".txt" 
                onChange={handleFileUpload}
                className="hidden" 
                id="combo-upload"
                disabled={isRunning}
              />
              <Button 
                variant="outline"
                className="w-full h-12 font-medium"
                onClick={() => document.getElementById('combo-upload')?.click()}
                disabled={isRunning}
              >
                <Upload className="w-4 h-4 mr-2" /> LOAD FILE
              </Button>
            </div>
          </div>
        </header>

        {/* Stats Grid - Clickable for Filtering */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <button onClick={() => setActiveFilter("all")} className="text-left w-full transition-transform active:scale-95">
            <StatsCard title="Total Checked" value={stats.total} type="total" active={activeFilter === "all"} />
          </button>
          <button onClick={() => setActiveFilter("live")} className="text-left w-full transition-transform active:scale-95">
            <StatsCard title="Live" value={stats.live} type="live" active={activeFilter === "live"} />
          </button>
          <button onClick={() => setActiveFilter("die")} className="text-left w-full transition-transform active:scale-95">
            <StatsCard title="Die" value={stats.die} type="die" active={activeFilter === "die"} />
          </button>
          <button onClick={() => setActiveFilter("error")} className="text-left w-full transition-transform active:scale-95">
            <StatsCard title="Errors" value={stats.error} type="error" active={activeFilter === "error"} />
          </button>
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Input Column */}
          <div className="lg:col-span-1 space-y-4 flex flex-col">
            <div className="glass-panel p-1 rounded-xl flex-1 flex flex-col h-[300px] lg:h-[500px]">
              <div className="p-3 border-b bg-card/50 flex justify-between items-center">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Input</span>
                <span className="text-xs text-muted-foreground font-mono">{input.split('\n').filter(l => l.trim()).length} Combos</span>
              </div>
              <Textarea 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="email@example.com:password"
                className="flex-1 bg-transparent border-none resize-none focus-visible:ring-0 p-4 font-mono text-xs sm:text-sm leading-relaxed"
                spellCheck={false}
                disabled={isRunning}
              />
            </div>
          </div>

          {/* Results Column */}
          <div className="lg:col-span-2 flex flex-col h-full space-y-4">
            
            {/* Progress Bar */}
            <div className="glass-panel p-4 rounded-xl space-y-3">
              <div className="flex justify-between text-xs font-medium uppercase tracking-wider text-muted-foreground">
                <span>Progress</span>
                <span>{Math.round(progress)}% ({processedCount}/{totalToProcess})</span>
              </div>
              <Progress value={progress} className="h-3 bg-secondary" />
            </div>

            {/* Results Actions */}
            <div className="flex flex-wrap gap-2 justify-end">
              <Button 
                size="sm" 
                variant="outline" 
                onClick={copyLive} 
                className="text-xs uppercase font-bold tracking-wider hover:bg-green-500/10 hover:text-green-500 hover:border-green-500/30"
              >
                <Copy className="w-3 h-3 mr-2" /> Copy Live
              </Button>
              <Button 
                size="sm" 
                variant="outline" 
                className="text-xs uppercase font-bold tracking-wider hover:bg-primary/10 hover:text-primary hover:border-primary/30"
              >
                <Download className="w-3 h-3 mr-2" /> Export All
              </Button>
            </div>

            {/* Results Feed */}
            <div className="glass-panel rounded-xl flex-1 overflow-hidden flex flex-col min-h-[400px]">
              <div className="p-3 border-b bg-card/50 flex items-center justify-between sticky top-0 backdrop-blur-md z-10">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {activeFilter === "all" ? "Live Feed" : `${activeFilter.toUpperCase()} Results`}
                  </span>
                  {activeFilter !== "all" && (
                    <button 
                      onClick={() => setActiveFilter("all")}
                      className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded uppercase font-bold"
                    >
                      Clear Filter
                    </button>
                  )}
                </div>
                <RefreshCw className={clsx("w-3 h-3 text-muted-foreground", isRunning && "animate-spin")} />
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
                <AnimatePresence initial={false}>
                  {filteredResults.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-muted-foreground/30 py-12 space-y-4">
                      <div className="p-6 rounded-full bg-secondary/30">
                        <Layers className="w-12 h-12" />
                      </div>
                      <p className="font-mono text-sm">
                        {activeFilter === "all" ? "Waiting for input..." : `No ${activeFilter} results found.`}
                      </p>
                    </div>
                  ) : (
                    filteredResults.map((result, index) => (
                      <ResultRow key={`${result.timestamp}-${index}`} result={result} index={index} />
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
