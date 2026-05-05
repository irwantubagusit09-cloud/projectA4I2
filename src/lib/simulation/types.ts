export const SIMULATION_STATE_VERSION = 1;

export interface SimulationPurchase {
  id: string;
  productId: string;
  productName: string;
  priceLabel: string;
  amountValue: number | null;
  certificateUrl: string | null;
  purchasedAt: string;
  status: "simulated";
}

export interface SimulationState {
  version: number;
  updatedAt: string | null;
  purchases: SimulationPurchase[];
}

export interface SimulationPurchaseInput {
  productId: string;
  productName: string;
  priceLabel: string;
  amountValue?: number | null;
  certificateUrl?: string | null;
  purchasedAt?: string;
}

export interface SimulationSummary {
  purchaseCount: number;
  ownedProductIds: string[];
  lastPurchasedAt: string | null;
}

export interface SimulationMembershipSummary {
  status: "approval-required" | "pending-purchase" | "active";
  tier: "SILVER" | "PREMIUM" | "PLATINUM";
  hasAccess: boolean;
  nextStepProductId: string | null;
}

export interface SimulationCertificate {
  id: string;
  certificateNumber: string;
  ownerName: string;
  ownerEmail: string;
  productId: string;
  productName: string;
  issuedAt: string;
  verificationPath: string;
  status: "valid";
}

export interface SimulationCertificateInput {
  ownerName: string;
  ownerEmail: string;
  productId: string;
  productName: string;
}

export interface SimulationCertificateSummary {
  count: number;
  latestIssuedAt: string | null;
}