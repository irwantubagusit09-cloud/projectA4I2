import {
  SIMULATION_STATE_VERSION,
  type SimulationPurchase,
  type SimulationPurchaseInput,
  type SimulationState,
  type SimulationSummary,
} from "@/lib/simulation/types";

export function createEmptySimulationState(): SimulationState {
  return {
    version: SIMULATION_STATE_VERSION,
    updatedAt: null,
    purchases: [],
  };
}

export function normalizeSimulationState(value: unknown): SimulationState {
  if (!value || typeof value !== "object") {
    return createEmptySimulationState();
  }

  const candidate = value as Partial<SimulationState>;
  const purchases = Array.isArray(candidate.purchases)
    ? candidate.purchases
        .map(normalizeSimulationPurchase)
        .filter((purchase): purchase is SimulationPurchase => purchase !== null)
    : [];

  return {
    version: SIMULATION_STATE_VERSION,
    updatedAt: typeof candidate.updatedAt === "string" ? candidate.updatedAt : null,
    purchases,
  };
}

export function createSimulationPurchase(input: SimulationPurchaseInput): SimulationPurchase {
  const purchasedAt = input.purchasedAt ?? new Date().toISOString();

  return {
    id: `SIM-${input.productId}-${Date.parse(purchasedAt)}`,
    productId: input.productId,
    productName: input.productName,
    priceLabel: input.priceLabel,
    amountValue: input.amountValue ?? null,
    certificateUrl: input.certificateUrl ?? null,
    purchasedAt,
    status: "simulated",
  };
}

export function addPurchase(
  state: SimulationState,
  purchase: SimulationPurchase,
): SimulationState {
  const nextPurchases = [purchase, ...state.purchases.filter((item) => item.productId !== purchase.productId)];

  return {
    version: SIMULATION_STATE_VERSION,
    updatedAt: purchase.purchasedAt,
    purchases: nextPurchases,
  };
}

export function getSimulationSummary(state: SimulationState): SimulationSummary {
  return {
    purchaseCount: state.purchases.length,
    ownedProductIds: state.purchases.map((purchase) => purchase.productId),
    lastPurchasedAt: state.purchases[0]?.purchasedAt ?? state.updatedAt,
  };
}

function normalizeSimulationPurchase(value: unknown): SimulationPurchase | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const candidate = value as Partial<SimulationPurchase>;
  if (
    typeof candidate.id !== "string" ||
    typeof candidate.productId !== "string" ||
    typeof candidate.productName !== "string" ||
    typeof candidate.priceLabel !== "string" ||
    typeof candidate.purchasedAt !== "string"
  ) {
    return null;
  }

  return {
    id: candidate.id,
    productId: candidate.productId,
    productName: candidate.productName,
    priceLabel: candidate.priceLabel,
    amountValue: typeof candidate.amountValue === "number" ? candidate.amountValue : null,
    certificateUrl: typeof candidate.certificateUrl === "string" ? candidate.certificateUrl : null,
    purchasedAt: candidate.purchasedAt,
    status: "simulated",
  };
}