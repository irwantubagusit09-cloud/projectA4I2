/**
 * Central configuration for Soft Launch Mode.
 * Toggle this boolean to instantly enable or disable route guards
 * and dynamic UI changes across the application.
 *
 * SOFT_LAUNCH_MODE = true  → Private Beta gate ACTIVE (public mode)
 * SOFT_LAUNCH_MODE = false → All routes OPEN (stakeholder review mode)
 *
 * Last changed: 2026-06-28 — Force rebuild for stakeholder review navbar update
 */
export const SOFT_LAUNCH_MODE = false;
