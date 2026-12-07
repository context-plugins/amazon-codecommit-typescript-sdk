import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Optional. The pull request event type about which you want to return information. */
export const PullRequestEventType = {
  PullRequestCreated: "PULL_REQUEST_CREATED",
  PullRequestStatusChanged: "PULL_REQUEST_STATUS_CHANGED",
  PullRequestSourceReferenceUpdated: "PULL_REQUEST_SOURCE_REFERENCE_UPDATED",
  PullRequestMergeStateChanged: "PULL_REQUEST_MERGE_STATE_CHANGED",
  PullRequestApprovalRuleCreated: "PULL_REQUEST_APPROVAL_RULE_CREATED",
  PullRequestApprovalRuleUpdated: "PULL_REQUEST_APPROVAL_RULE_UPDATED",
  PullRequestApprovalRuleDeleted: "PULL_REQUEST_APPROVAL_RULE_DELETED",
  PullRequestApprovalRuleOverridden: "PULL_REQUEST_APPROVAL_RULE_OVERRIDDEN",
  PullRequestApprovalStateChanged: "PULL_REQUEST_APPROVAL_STATE_CHANGED",
} as const;
export type PullRequestEventType =
  | (typeof PullRequestEventType)[keyof typeof PullRequestEventType]
  | (string & {});

export const pullRequestEventTypeSchema: EnumSchema<PullRequestEventType> =
  s.enumOf<PullRequestEventType>(PullRequestEventType);
