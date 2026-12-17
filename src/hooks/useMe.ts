import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { User } from "../types";

// E1/E2 : pour savoir quels posts sont « les miens », on demande au backend qui porte le token.
// Au jour 4, cette query sera remplacée par le contexte d'authentification.
export function useMe() {
  return useQuery({
    queryKey: ["me"],
    queryFn: async ({ signal }): Promise<User> => {
      const res = await apiFetch("/auth/me", { signal });
      return res.json();
    },
    staleTime: Infinity, // l'utilisateur connecté ne change pas pendant la session
    retry: false, // un token refusé le restera : inutile de réessayer 3 fois
  });
}
