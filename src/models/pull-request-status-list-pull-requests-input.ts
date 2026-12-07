import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional. The status of the pull request. If used, this refines the results to the pull requests
 * that match the specified status.
 */
export const PullRequestStatusListPullRequestsInput = {
  Open: "OPEN",
  Closed: "CLOSED",
} as const;
export type PullRequestStatusListPullRequestsInput =
  | (typeof PullRequestStatusListPullRequestsInput)[keyof typeof PullRequestStatusListPullRequestsInput]
  | (string & {});

export const pullRequestStatusListPullRequestsInputSchema: EnumSchema<PullRequestStatusListPullRequestsInput> =
  s.enumOf<PullRequestStatusListPullRequestsInput>(PullRequestStatusListPullRequestsInput);
