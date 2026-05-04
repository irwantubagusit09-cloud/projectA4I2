import {
  addPurchase,
  createSimulationPurchase,
  getSimulationSummary,
} from "@/lib/simulation/purchaseService";
import {
  readSimulationState,
  writeSimulationState,
} from "@/lib/simulation/storage";
import type {
  SimulationPurchaseInput,
  SimulationState,
  SimulationSummary,
} from "@/lib/simulation/types";

type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export function getStoredSimulationState(
  storage: StorageLike | null | undefined,
): SimulationState {
  return readSimulationState(storage);
}

export function getStoredSimulationSummary(
  storage: StorageLike | null | undefined,
): SimulationSummary {
  return getSimulationSummary(readSimulationState(storage));
}

export function simulatePurchase(
  storage: StorageLike | null | undefined,
  input: SimulationPurchaseInput,
): SimulationState {
  const purchase = createSimulationPurchase(input);
  const state = readSimulationState(storage);
  return writeSimulationState(storage, addPurchase(state, purchase));
}