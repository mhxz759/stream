import { motion } from "framer-motion";
import { StatusBadge } from "./StatusBadge";
import { CheckResult } from "@shared/schema";

interface ResultRowProps {
  result: any;
  index: number;
}

export function ResultRow({ result, index }: ResultRowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="group flex flex-col sm:flex-row sm:items-center gap-3 p-3 bg-card/40 hover:bg-card/60 border border-transparent hover:border-border/50 rounded-lg transition-colors"
    >
      <div className="flex-shrink-0">
        <StatusBadge status={result.status} className="w-16" />
      </div>
      
      <div className="flex-1 min-w-0 font-mono text-sm">
        <div className="truncate text-foreground/90 font-medium">
          {result.email}{result.status === "live" && `:${result.password}`}
        </div>
        
        {/* Render details if available */}
        {result.status === "live" && result.details && (
          <div className="mt-1 text-xs text-muted-foreground flex flex-wrap gap-2">
            {Object.entries(result.details).map(([key, value]) => (
              <span key={key} className="inline-flex items-center gap-1">
                <span className="opacity-70 uppercase text-[10px]">{key}:</span>
                <span className="text-primary/80">{String(value)}</span>
              </span>
            ))}
          </div>
        )}

        {/* Render error message if error */}
        {result.status !== "live" && result.message && (
          <div className="mt-1 text-xs text-muted-foreground italic">
            {result.message}
          </div>
        )}
      </div>

      <div className="text-[10px] text-muted-foreground/50 tabular-nums self-end sm:self-center">
        {new Date().toLocaleTimeString()}
      </div>
    </motion.div>
  );
}
