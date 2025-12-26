import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { CheckRequest } from "@shared/schema";

export function useCheckAccount() {
  return useMutation({
    mutationFn: async (data: CheckRequest) => {
      const res = await fetch(api.check.path, {
        method: api.check.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Failed to check account");
      }

      const result = await res.json();
      return result;
    },
  });
}
