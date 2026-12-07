import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCodeCommitOperationsApi = {
  CodeCommit20150413EvaluatePullRequestApprovalRules: "CodeCommit_20150413.EvaluatePullRequestApprovalRules",
} as const;
export type XAmzTargetAwsCodeCommitOperationsApi =
  | (typeof XAmzTargetAwsCodeCommitOperationsApi)[keyof typeof XAmzTargetAwsCodeCommitOperationsApi]
  | (string & {});

export const xAmzTargetAwsCodeCommitOperationsApiSchema: EnumSchema<XAmzTargetAwsCodeCommitOperationsApi> =
  s.enumOf<XAmzTargetAwsCodeCommitOperationsApi>(XAmzTargetAwsCodeCommitOperationsApi);
