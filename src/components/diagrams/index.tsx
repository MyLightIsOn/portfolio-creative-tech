import type { ComponentType } from "react";
import { TrustCalibration, TrustComponents, TrustLedger, TrustOutputs } from "./trust";

/** Diagrams drawn in code. A content block picks one by name. */
export const diagrams = {
  "trust-calibration": TrustCalibration,
  "trust-components": TrustComponents,
  "trust-ledger": TrustLedger,
  "trust-outputs": TrustOutputs,
} satisfies Record<string, ComponentType>;

export type DiagramName = keyof typeof diagrams;
