import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether the change type of the difference is an addition (A), deletion (D), or modification (M).
 */
export const ChangeType = {
  A: "A",
  M: "M",
  D: "D",
} as const;
export type ChangeType = (typeof ChangeType)[keyof typeof ChangeType] | (string & {});

export const changeTypeSchema: EnumSchema<ChangeType> = s.enumOf<ChangeType>(ChangeType);
