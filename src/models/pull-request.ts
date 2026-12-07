import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { approvalRuleSchema, type ApprovalRule } from "./approval-rule.js";
import {
  pullRequestStatusPullRequestSchema,
  type PullRequestStatusPullRequest,
} from "./pull-request-status-pull-request.js";
import { pullRequestTargetSchema, type PullRequestTarget } from "./pull-request-target.js";

export type PullRequest = {
  /** The system-generated ID of the pull request. */
  pullRequestId?: string;
  /**
   * The user-defined title of the pull request. This title is displayed in the list of pull
   * requests to other repository users.
   */
  title?: string;
  /**
   * The user-defined description of the pull request. This description can be used to clarify what
   * should be reviewed and other details of the request.
   */
  description?: string;
  /**
   * The day and time of the last user or system activity on the pull request, in timestamp format.
   */
  lastActivityDate?: Date;
  /** The date and time the pull request was originally created, in timestamp format. */
  creationDate?: Date;
  /** The status of the pull request. Pull request status can only change from OPEN to CLOSED. */
  pullRequestStatus?: PullRequestStatusPullRequest;
  /** The Amazon Resource Name (ARN) of the user who created the pull request. */
  authorArn?: string;
  /**
   * The targets of the pull request, including the source branch and destination branch for the
   * pull request.
   */
  pullRequestTargets?: PullRequestTarget[];
  /**
   * A unique, client-generated idempotency token that, when provided in a request, ensures the
   * request cannot be repeated with a changed parameter. If a request is received with the same
   * parameters and a token is included, the request returns information about the initial request
   * that used that token.
   */
  clientRequestToken?: string;
  /** The system-generated revision ID for the pull request. */
  revisionId?: string;
  /** The approval rules applied to the pull request. */
  approvalRules?: ApprovalRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pullRequestSchema: Schema<PullRequest> = s.object<PullRequest>(
  {
    pullRequestId: s.optional(s.string()),
    title: s.optional(s.string()),
    description: s.optional(s.string()),
    lastActivityDate: s.optional(s.dateTime()),
    creationDate: s.optional(s.dateTime()),
    pullRequestStatus: s.optional(s.lazy(() => pullRequestStatusPullRequestSchema)),
    authorArn: s.optional(s.string()),
    pullRequestTargets: s.optional(s.array(s.lazy(() => pullRequestTargetSchema))),
    clientRequestToken: s.optional(s.string()),
    revisionId: s.optional(s.string()),
    approvalRules: s.optional(s.array(s.lazy(() => approvalRuleSchema))),
  },
  { additionalProperties: s.json() },
);
