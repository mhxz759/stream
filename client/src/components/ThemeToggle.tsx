import { useEffect } from "react";

type ServiceType = "netflix" | "duolingo" | "ufc";

interface ThemeToggleProps {
  service: ServiceType;
}

export function ThemeToggle({ service }: ThemeToggleProps) {
  useEffect(() => {
    const root = document.documentElement;
    let color = "";
    
    switch (service) {
      case "netflix":
        color = "354 85% 47%";
        break;
      case "duolingo":
        color = "88 98% 40%";
        break;
      case "ufc":
        color = "0 91% 43%";
        break;
    }

    root.style.setProperty("--primary", color);
    root.style.setProperty("--ring", color);
  }, [service]);

  return null;
}
