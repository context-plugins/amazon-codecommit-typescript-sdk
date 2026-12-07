import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetMergeConflicts = {
  CodeCommit20150413GetMergeConflicts: "CodeCommit_20150413.GetMergeConflicts",
} as const;
export type XAmzTargetGetMergeConflicts =
  | (typeof XAmzTargetGetMergeConflicts)[keyof typeof XAmzTargetGetMergeConflicts]
  | (string & {});

export const xAmzTargetGetMergeConflictsSchema: EnumSchema<XAmzTargetGetMergeConflicts> =
  s.enumOf<XAmzTargetGetMergeConflicts>(XAmzTargetGetMergeConflicts);
