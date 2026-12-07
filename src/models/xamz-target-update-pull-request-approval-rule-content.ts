import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdatePullRequestApprovalRuleContent = {
  CodeCommit20150413UpdatePullRequestApprovalRuleContent:
    "CodeCommit_20150413.UpdatePullRequestApprovalRuleContent",
} as const;
export type XAmzTargetUpdatePullRequestApprovalRuleContent =
  | (typeof XAmzTargetUpdatePullRequestApprovalRuleContent)[keyof typeof XAmzTargetUpdatePullRequestApprovalRuleContent]
  | (string & {});

export const xAmzTargetUpdatePullRequestApprovalRuleContentSchema: EnumSchema<XAmzTargetUpdatePullRequestApprovalRuleContent> =
  s.enumOf<XAmzTargetUpdatePullRequestApprovalRuleContent>(XAmzTargetUpdatePullRequestApprovalRuleContent);
