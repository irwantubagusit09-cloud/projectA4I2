import type {
  SimulationMembershipSummary,
  SimulationSummary,
} from "@/lib/simulation/types";

type MembershipTier = SimulationMembershipSummary["tier"];

export function getSimulationMembershipSummary(input: {
  isApproved: boolean;
  tier: MembershipTier;
  simulation: SimulationSummary;
}): SimulationMembershipSummary {
  if (!input.isApproved) {
    return {
      status: "approval-required",
      tier: input.tier,
      hasAccess: false,
      nextStepProductId: null,
    };
  }

  if (input.simulation.purchaseCount < 1) {
    return {
      status: "pending-purchase",
      tier: input.tier,
      hasAccess: false,
      nextStepProductId: null,
    };
  }

  return {
    status: "active",
    tier: input.tier,
    hasAccess: true,
    nextStepProductId: input.simulation.ownedProductIds[0] ?? null,
  };
}