import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the pull request. Pull request status can only change from OPEN to CLOSED. */
export const PullRequestStatusPullRequest = {
  Open: "OPEN",
  Closed: "CLOSED",
} as const;
export type PullRequestStatusPullRequest =
  | (typeof PullRequestStatusPullRequest)[keyof typeof PullRequestStatusPullRequest]
  | (string & {});

export const pullRequestStatusPullRequestSchema: EnumSchema<PullRequestStatusPullRequest> =
  s.enumOf<PullRequestStatusPullRequest>(PullRequestStatusPullRequest);
