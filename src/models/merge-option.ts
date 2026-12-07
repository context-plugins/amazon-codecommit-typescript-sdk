import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The merge option or strategy you want to use to merge the code. */
export const MergeOption = {
  FastForwardMerge: "FAST_FORWARD_MERGE",
  SquashMerge: "SQUASH_MERGE",
  ThreeWayMerge: "THREE_WAY_MERGE",
} as const;
export type MergeOption = (typeof MergeOption)[keyof typeof MergeOption] | (string & {});

export const mergeOptionSchema: EnumSchema<MergeOption> = s.enumOf<MergeOption>(MergeOption);
