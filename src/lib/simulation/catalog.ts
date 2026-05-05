const SIMULATION_PRODUCT_IDS = ["GDP001", "GDP002", "GDP003"];

export function getSimulationProductId(index = 0): string {
  return SIMULATION_PRODUCT_IDS[Math.abs(index) % SIMULATION_PRODUCT_IDS.length];
}

export function getSimulationCheckoutHref(index = 0): string {
  return `/shop/checkout?product=${getSimulationProductId(index)}`;
}