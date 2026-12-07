import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdatePullRequestApprovalState = {
  CodeCommit20150413UpdatePullRequestApprovalState: "CodeCommit_20150413.UpdatePullRequestApprovalState",
} as const;
export type XAmzTargetUpdatePullRequestApprovalState =
  | (typeof XAmzTargetUpdatePullRequestApprovalState)[keyof typeof XAmzTargetUpdatePullRequestApprovalState]
  | (string & {});

export const xAmzTargetUpdatePullRequestApprovalStateSchema: EnumSchema<XAmzTargetUpdatePullRequestApprovalState> =
  s.enumOf<XAmzTargetUpdatePullRequestApprovalState>(XAmzTargetUpdatePullRequestApprovalState);
