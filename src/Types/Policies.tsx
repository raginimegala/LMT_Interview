export type PolicyType = "Single Trip" | "Annual";

export interface Policy {
  id: string;
  name: string;
  status: "Active" | "Expired";
  policyStart: string;
  policyEnd: string;
  type: PolicyType;
  destination?: string;
  coverageLimit?: number;
}