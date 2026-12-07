import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetOverridePullRequestApprovalRules = {
  CodeCommit20150413OverridePullRequestApprovalRules: "CodeCommit_20150413.OverridePullRequestApprovalRules",
} as const;
export type XAmzTargetOverridePullRequestApprovalRules =
  | (typeof XAmzTargetOverridePullRequestApprovalRules)[keyof typeof XAmzTargetOverridePullRequestApprovalRules]
  | (string & {});

export const xAmzTargetOverridePullRequestApprovalRulesSchema: EnumSchema<XAmzTargetOverridePullRequestApprovalRules> =
  s.enumOf<XAmzTargetOverridePullRequestApprovalRules>(XAmzTargetOverridePullRequestApprovalRules);
