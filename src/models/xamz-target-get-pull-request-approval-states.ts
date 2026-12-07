import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetPullRequestApprovalStates = {
  CodeCommit20150413GetPullRequestApprovalStates: "CodeCommit_20150413.GetPullRequestApprovalStates",
} as const;
export type XAmzTargetGetPullRequestApprovalStates =
  | (typeof XAmzTargetGetPullRequestApprovalStates)[keyof typeof XAmzTargetGetPullRequestApprovalStates]
  | (string & {});

export const xAmzTargetGetPullRequestApprovalStatesSchema: EnumSchema<XAmzTargetGetPullRequestApprovalStates> =
  s.enumOf<XAmzTargetGetPullRequestApprovalStates>(XAmzTargetGetPullRequestApprovalStates);
