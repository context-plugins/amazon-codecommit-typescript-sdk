import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The changed status of the pull request. */
export const PullRequestStatus = {
  Open: "OPEN",
  Closed: "CLOSED",
} as const;
export type PullRequestStatus = (typeof PullRequestStatus)[keyof typeof PullRequestStatus] | (string & {});

export const pullRequestStatusSchema: EnumSchema<PullRequestStatus> =
  s.enumOf<PullRequestStatus>(PullRequestStatus);
