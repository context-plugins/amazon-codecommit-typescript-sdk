import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeletePullRequestApprovalRule = {
  CodeCommit20150413DeletePullRequestApprovalRule: "CodeCommit_20150413.DeletePullRequestApprovalRule",
} as const;
export type XAmzTargetDeletePullRequestApprovalRule =
  | (typeof XAmzTargetDeletePullRequestApprovalRule)[keyof typeof XAmzTargetDeletePullRequestApprovalRule]
  | (string & {});

export const xAmzTargetDeletePullRequestApprovalRuleSchema: EnumSchema<XAmzTargetDeletePullRequestApprovalRule> =
  s.enumOf<XAmzTargetDeletePullRequestApprovalRule>(XAmzTargetDeletePullRequestApprovalRule);
