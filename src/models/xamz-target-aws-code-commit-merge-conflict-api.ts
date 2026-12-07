import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCodeCommitMergeConflictApi = {
  CodeCommit20150413BatchDescribeMergeConflicts: "CodeCommit_20150413.BatchDescribeMergeConflicts",
} as const;
export type XAmzTargetAwsCodeCommitMergeConflictApi =
  | (typeof XAmzTargetAwsCodeCommitMergeConflictApi)[keyof typeof XAmzTargetAwsCodeCommitMergeConflictApi]
  | (string & {});

export const xAmzTargetAwsCodeCommitMergeConflictApiSchema: EnumSchema<XAmzTargetAwsCodeCommitMergeConflictApi> =
  s.enumOf<XAmzTargetAwsCodeCommitMergeConflictApi>(XAmzTargetAwsCodeCommitMergeConflictApi);
