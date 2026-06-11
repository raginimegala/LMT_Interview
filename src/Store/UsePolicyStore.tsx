import { create } from "zustand";
import { Policy } from "../types/policy";

interface PolicyStore {
  policies: Policy[];
  loading: boolean;
 setPolicies: (policies: Policy[]) => void;
  setLoading: (loading: boolean) => void;
}

export const usePolicyStore = create<PolicyStore>(
  (set) => ({
    policies: [],
    loading: false,

    setPolicies: (policies) => set({ policies }),

    setLoading: (loading) => set({ loading }),
  })
);