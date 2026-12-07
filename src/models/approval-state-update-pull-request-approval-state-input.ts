import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The approval state to associate with the user on the pull request. */
export const ApprovalStateUpdatePullRequestApprovalStateInput = {
  Approve: "APPROVE",
  Revoke: "REVOKE",
} as const;
export type ApprovalStateUpdatePullRequestApprovalStateInput =
  | (typeof ApprovalStateUpdatePullRequestApprovalStateInput)[keyof typeof ApprovalStateUpdatePullRequestApprovalStateInput]
  | (string & {});

export const approvalStateUpdatePullRequestApprovalStateInputSchema: EnumSchema<ApprovalStateUpdatePullRequestApprovalStateInput> =
  s.enumOf<ApprovalStateUpdatePullRequestApprovalStateInput>(
    ApprovalStateUpdatePullRequestApprovalStateInput,
  );
