import policies from "../Data/Policies.json";
import type { Policy } from "../Types/Policies";

export const getPolicies = async (): Promise<Policy[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(policies as Policy[]);
    }, 1000);
  });
};
