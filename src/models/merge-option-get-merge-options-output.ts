import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MergeOptionGetMergeOptionsOutput = {
  FastForwardMerge: "FAST_FORWARD_MERGE",
  SquashMerge: "SQUASH_MERGE",
  ThreeWayMerge: "THREE_WAY_MERGE",
} as const;
export type MergeOptionGetMergeOptionsOutput =
  | (typeof MergeOptionGetMergeOptionsOutput)[keyof typeof MergeOptionGetMergeOptionsOutput]
  | (string & {});

export const mergeOptionGetMergeOptionsOutputSchema: EnumSchema<MergeOptionGetMergeOptionsOutput> =
  s.enumOf<MergeOptionGetMergeOptionsOutput>(MergeOptionGetMergeOptionsOutput);
