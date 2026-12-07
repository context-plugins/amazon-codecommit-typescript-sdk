import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeMergeConflicts = {
  CodeCommit20150413DescribeMergeConflicts: "CodeCommit_20150413.DescribeMergeConflicts",
} as const;
export type XAmzTargetDescribeMergeConflicts =
  | (typeof XAmzTargetDescribeMergeConflicts)[keyof typeof XAmzTargetDescribeMergeConflicts]
  | (string & {});

export const xAmzTargetDescribeMergeConflictsSchema: EnumSchema<XAmzTargetDescribeMergeConflicts> =
  s.enumOf<XAmzTargetDescribeMergeConflicts>(XAmzTargetDescribeMergeConflicts);
