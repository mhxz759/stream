import { motion } from "framer-motion";
import { clsx } from "clsx";

type ServiceType = "netflix" | "duolingo" | "ufc" | "disney";

interface ServiceTabsProps {
  activeService: ServiceType;
  onChange: (service: ServiceType) => void;
  disabled?: boolean;
}

export function ServiceTabs({ activeService, onChange, disabled }: ServiceTabsProps) {
  const tabs = [
    { id: "netflix", label: "NETFLIX", color: "hover:text-[#E50914]" },
    { id: "duolingo", label: "DUOLINGO", color: "hover:text-[#58CC02]" },
    { id: "ufc", label: "UFC PASS", color: "hover:text-[#D20A0A]" },
    { id: "disney", label: "DISNEY+", color: "hover:text-[#0063E5]" },
  ] as const;

  return (
    <div className="flex p-1 bg-card/50 backdrop-blur-sm border rounded-xl overflow-hidden relative">
      {tabs.map((tab) => {
        const isActive = activeService === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => !disabled && onChange(tab.id)}
            disabled={disabled}
            className={clsx(
              "relative flex-1 py-3 text-sm sm:text-base font-bold tracking-wide transition-all duration-300 outline-none select-none",
              isActive ? "text-white" : "text-muted-foreground hover:bg-white/5",
              disabled && "opacity-50 cursor-not-allowed",
              tab.color
            )}
          >
            {isActive && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-primary shadow-[0_0_20px_rgba(0,0,0,0.3)] rounded-lg"
                initial={false}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
