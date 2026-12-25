import type { ComponentType } from "react";
import { AxisChain, LoggerTiming } from "./axis";
import { GuAbility, GuDesigns, GuMenus, GuPace, GuTradeoff } from "./gu";
import { GuTrial } from "./gu-trial";
import { DsBaseline, DsCeiling, DsLevels, DsLoop, DsMeasurable, DsSpecification } from "./ds";
import { HlConfidence, HlDecline, HlDependency, HlIronies, HlRegime, HlSkills } from "./hl";
import { MysteryCompletions } from "./mystery";
import { PanoplyBook } from "./panoply";
import { ShadowBoundary } from "./shadow";
import { TrustCalibration, TrustComponents, TrustLedger, TrustOutputs } from "./trust";
import { TrustTrial } from "./trust-trial";
import { TtFailures, TtHandoff, TtLayers, TtProgress, TtSpectrum } from "./tt";

/** Diagrams drawn in code. A content block picks one by name. */
export const diagrams = {
  "axis-chain": AxisChain,
  "logger-timing": LoggerTiming,
  "panoply-book": PanoplyBook,
  "shadow-boundary": ShadowBoundary,
  "mystery-completions": MysteryCompletions,
  "trust-calibration": TrustCalibration,
  "trust-components": TrustComponents,
  "trust-ledger": TrustLedger,
  "trust-outputs": TrustOutputs,
  "trust-trial": TrustTrial,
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
  "hl-decline": HlDecline,
  "hl-ironies": HlIronies,
  "hl-skills": HlSkills,
  "hl-confidence": HlConfidence,
  "hl-regime": HlRegime,
  "hl-dependency": HlDependency,
  "gu-menus": GuMenus,
  "gu-designs": GuDesigns,
  "gu-tradeoff": GuTradeoff,
  "gu-trial": GuTrial,
  "gu-ability": GuAbility,
  "gu-pace": GuPace,
} satisfies Record<string, ComponentType>;

export type DiagramName = keyof typeof diagrams;
