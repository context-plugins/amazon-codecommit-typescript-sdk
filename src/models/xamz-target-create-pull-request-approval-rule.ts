import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreatePullRequestApprovalRule = {
  CodeCommit20150413CreatePullRequestApprovalRule: "CodeCommit_20150413.CreatePullRequestApprovalRule",
} as const;
export type XAmzTargetCreatePullRequestApprovalRule =
  | (typeof XAmzTargetCreatePullRequestApprovalRule)[keyof typeof XAmzTargetCreatePullRequestApprovalRule]
  | (string & {});

export const xAmzTargetCreatePullRequestApprovalRuleSchema: EnumSchema<XAmzTargetCreatePullRequestApprovalRule> =
  s.enumOf<XAmzTargetCreatePullRequestApprovalRule>(XAmzTargetCreatePullRequestApprovalRule);
