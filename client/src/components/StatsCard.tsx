import { motion } from "framer-motion";
import { CheckCircle2, XCircle, AlertTriangle, Layers } from "lucide-react";
import { Card } from "@/components/ui/card";
import { clsx } from "clsx";

interface StatsCardProps {
  title: string;
  value: number;
  type: "total" | "live" | "die" | "error";
  active?: boolean;
}

export function StatsCard({ title, value, type, active }: StatsCardProps) {
  const config = {
    total: {
      icon: Layers,
      color: "text-muted-foreground",
      bg: "bg-muted/10",
      border: active ? "border-primary" : "border-border",
    },
    live: {
      icon: CheckCircle2,
      color: "text-green-500",
      bg: "bg-green-500/10",
      border: active ? "border-green-500" : "border-green-500/20",
    },
    die: {
      icon: XCircle,
      color: "text-red-500",
      bg: "bg-red-500/10",
      border: active ? "border-red-500" : "border-red-500/20",
    },
    error: {
      icon: AlertTriangle,
      color: "text-yellow-500",
      bg: "bg-yellow-500/10",
      border: active ? "border-yellow-500" : "border-yellow-500/20",
    },
  };

  const { icon: Icon, color, bg, border } = config[type];

  return (
    <Card className={clsx(
      "relative overflow-hidden border p-4 sm:p-6 transition-all duration-200",
      bg,
      border,
      active && "ring-2 ring-offset-2 ring-primary ring-offset-background scale-[1.02] shadow-lg"
    )}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            {title}
          </p>
          <motion.div
            key={value}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-2 text-3xl sm:text-4xl font-bold font-display"
          >
            {value}
          </motion.div>
        </div>
        <div className={clsx("p-3 rounded-full bg-background/50 backdrop-blur-sm", color)}>
          <Icon className="w-6 h-6 sm:w-8 sm:h-8" />
        </div>
      </div>
    </Card>
  );
}
