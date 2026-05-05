import {
  addPurchase,
  createSimulationPurchase,
  getSimulationSummary,
} from "@/lib/simulation/purchaseService";
import {
  createCertificate,
  downloadCertificatePdf,
  getCertificateById,
  getCertificates,
  saveCertificate,
} from "@/lib/simulation/certificateService";
import {
  clearSimulationState,
  readSimulationState,
  writeSimulationState,
} from "@/lib/simulation/storage";
import type {
  SimulationCertificate,
  SimulationCertificateInput,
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

export function resetStoredSimulationState(
  storage: StorageLike | null | undefined,
): void {
  clearSimulationState(storage);
}

export function issueSimulationCertificate(
  storage: StorageLike | null | undefined,
  input: SimulationCertificateInput,
): SimulationCertificate {
  const certificate = createCertificate(input);
  saveCertificate(storage, certificate);
  return certificate;
}

export function getStoredCertificates(
  storage: StorageLike | null | undefined,
): SimulationCertificate[] {
  return getCertificates(storage);
}

export function getStoredCertificateById(
  storage: StorageLike | null | undefined,
  id: string,
): SimulationCertificate | null {
  return getCertificateById(storage, id);
}

export async function downloadStoredCertificatePdf(
  certificate: SimulationCertificate,
  origin: string,
): Promise<void> {
  await downloadCertificatePdf(certificate, origin);
}