import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCodeCommitBranchApi = {
  CodeCommit20150413CreateBranch: "CodeCommit_20150413.CreateBranch",
} as const;
export type XAmzTargetAwsCodeCommitBranchApi =
  | (typeof XAmzTargetAwsCodeCommitBranchApi)[keyof typeof XAmzTargetAwsCodeCommitBranchApi]
  | (string & {});

export const xAmzTargetAwsCodeCommitBranchApiSchema: EnumSchema<XAmzTargetAwsCodeCommitBranchApi> =
  s.enumOf<XAmzTargetAwsCodeCommitBranchApi>(XAmzTargetAwsCodeCommitBranchApi);
