import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdatePullRequestStatus = {
  CodeCommit20150413UpdatePullRequestStatus: "CodeCommit_20150413.UpdatePullRequestStatus",
} as const;
export type XAmzTargetUpdatePullRequestStatus =
  | (typeof XAmzTargetUpdatePullRequestStatus)[keyof typeof XAmzTargetUpdatePullRequestStatus]
  | (string & {});

export const xAmzTargetUpdatePullRequestStatusSchema: EnumSchema<XAmzTargetUpdatePullRequestStatus> =
  s.enumOf<XAmzTargetUpdatePullRequestStatus>(XAmzTargetUpdatePullRequestStatus);
