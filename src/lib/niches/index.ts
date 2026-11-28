import type { NicheCopy, NicheKey } from "../types";
import { general } from "./general";
import { trades } from "./trades";
import { construction } from "./construction";
import { professional } from "./professional";
import { wellness } from "./wellness";
import { hospitality } from "./hospitality";
import { retail } from "./retail";
import { realestate } from "./realestate";

/**
 * One file per niche. Each holds the 8 system questions, the priority answers,
 * the volume and value questions, and the results copy, all in that niche's words.
 * To add a niche: copy general.ts, rewrite it, add it here and to the industry
 * options in content.ts. verify-scoring checks the structure and the math.
 */
export const niches: Record<NicheKey, NicheCopy> = {
  general,
  trades,
  construction,
  professional,
  wellness,
  hospitality,
  retail,
  realestate,
};
