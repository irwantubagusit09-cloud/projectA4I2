import { createEmptySimulationState, normalizeSimulationState } from "@/lib/simulation/purchaseService";
import type { SimulationState } from "@/lib/simulation/types";

export const SIMULATION_STORAGE_KEY = "gdp_simulation_state";

type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export function readSimulationState(storage: StorageLike | null | undefined): SimulationState {
  if (!storage) {
    return createEmptySimulationState();
  }

  try {
    const rawValue = storage.getItem(SIMULATION_STORAGE_KEY);
    if (!rawValue) {
      return createEmptySimulationState();
    }

    return normalizeSimulationState(JSON.parse(rawValue));
  } catch {
    return createEmptySimulationState();
  }
}

export function writeSimulationState(storage: StorageLike | null | undefined, state: SimulationState): SimulationState {
  const normalized = normalizeSimulationState(state);
  if (!storage) {
    return normalized;
  }

  storage.setItem(SIMULATION_STORAGE_KEY, JSON.stringify(normalized));
  return normalized;
}

export function clearSimulationState(storage: StorageLike | null | undefined): void {
  if (!storage) {
    return;
  }

  storage.removeItem(SIMULATION_STORAGE_KEY);
}