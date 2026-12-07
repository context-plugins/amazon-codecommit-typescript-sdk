import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The merge strategy used in the merge. */
export const MergeOptionMergeMetadata = {
  FastForwardMerge: "FAST_FORWARD_MERGE",
  SquashMerge: "SQUASH_MERGE",
  ThreeWayMerge: "THREE_WAY_MERGE",
} as const;
export type MergeOptionMergeMetadata =
  | (typeof MergeOptionMergeMetadata)[keyof typeof MergeOptionMergeMetadata]
  | (string & {});

export const mergeOptionMergeMetadataSchema: EnumSchema<MergeOptionMergeMetadata> =
  s.enumOf<MergeOptionMergeMetadata>(MergeOptionMergeMetadata);
