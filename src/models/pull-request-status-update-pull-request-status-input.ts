import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the pull request. The only valid operations are to update the status from OPEN to
 * OPEN, OPEN to CLOSED or from CLOSED to CLOSED.
 */
export const PullRequestStatusUpdatePullRequestStatusInput = {
  Open: "OPEN",
  Closed: "CLOSED",
} as const;
export type PullRequestStatusUpdatePullRequestStatusInput =
  | (typeof PullRequestStatusUpdatePullRequestStatusInput)[keyof typeof PullRequestStatusUpdatePullRequestStatusInput]
  | (string & {});

export const pullRequestStatusUpdatePullRequestStatusInputSchema: EnumSchema<PullRequestStatusUpdatePullRequestStatusInput> =
  s.enumOf<PullRequestStatusUpdatePullRequestStatusInput>(PullRequestStatusUpdatePullRequestStatusInput);
