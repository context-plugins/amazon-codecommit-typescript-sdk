import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetMergeCommit = {
  CodeCommit20150413GetMergeCommit: "CodeCommit_20150413.GetMergeCommit",
} as const;
export type XAmzTargetGetMergeCommit =
  | (typeof XAmzTargetGetMergeCommit)[keyof typeof XAmzTargetGetMergeCommit]
  | (string & {});

export const xAmzTargetGetMergeCommitSchema: EnumSchema<XAmzTargetGetMergeCommit> =
  s.enumOf<XAmzTargetGetMergeCommit>(XAmzTargetGetMergeCommit);
