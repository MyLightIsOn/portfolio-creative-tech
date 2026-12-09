import type { ComponentType } from "react";
import { DsBaseline, DsCeiling, DsLevels, DsLoop, DsMeasurable, DsSpecification } from "./ds";
import { TrustCalibration, TrustComponents, TrustLedger, TrustOutputs } from "./trust";
import { TtFailures, TtHandoff, TtLayers, TtProgress, TtSpectrum } from "./tt";

/** Diagrams drawn in code. A content block picks one by name. */
export const diagrams = {
  "trust-calibration": TrustCalibration,
  "trust-components": TrustComponents,
  "trust-ledger": TrustLedger,
  "trust-outputs": TrustOutputs,
  "tt-layers": TtLayers,
  "tt-progress": TtProgress,
  "tt-failures": TtFailures,
  "tt-spectrum": TtSpectrum,
  "tt-handoff": TtHandoff,
  "ds-baseline": DsBaseline,
  "ds-levels": DsLevels,
  "ds-loop": DsLoop,
  "ds-specification": DsSpecification,
  "ds-ceiling": DsCeiling,
  "ds-measurable": DsMeasurable,
} satisfies Record<string, ComponentType>;

export type DiagramName = keyof typeof diagrams;
