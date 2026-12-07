import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The approval status for the pull request. */
export const ApprovalStatus = {
  Approve: "APPROVE",
  Revoke: "REVOKE",
} as const;
export type ApprovalStatus = (typeof ApprovalStatus)[keyof typeof ApprovalStatus] | (string & {});

export const approvalStatusSchema: EnumSchema<ApprovalStatus> = s.enumOf<ApprovalStatus>(ApprovalStatus);
