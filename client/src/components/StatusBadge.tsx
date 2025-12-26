import { clsx } from "clsx";

interface StatusBadgeProps {
  status: "live" | "die" | "error";
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const styles = {
    live: "bg-green-500/10 text-green-500 border-green-500/20 shadow-[0_0_10px_-3px_rgba(34,197,94,0.4)]",
    die: "bg-red-500/10 text-red-500 border-red-500/20",
    error: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  };

  return (
    <span
      className={clsx(
        "inline-flex items-center justify-center px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider border",
        styles[status],
        className
      )}
    >
      {status}
    </span>
  );
}
