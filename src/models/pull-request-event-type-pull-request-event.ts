import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the pull request event (for example, a status change event
 * (PULL_REQUEST_STATUS_CHANGED) or update event (PULL_REQUEST_SOURCE_REFERENCE_UPDATED)).
 */
export const PullRequestEventTypePullRequestEvent = {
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
export type PullRequestEventTypePullRequestEvent =
  | (typeof PullRequestEventTypePullRequestEvent)[keyof typeof PullRequestEventTypePullRequestEvent]
  | (string & {});

export const pullRequestEventTypePullRequestEventSchema: EnumSchema<PullRequestEventTypePullRequestEvent> =
  s.enumOf<PullRequestEventTypePullRequestEvent>(PullRequestEventTypePullRequestEvent);
