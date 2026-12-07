import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the approval, APPROVE or REVOKE. REVOKE states are not stored. */
export const ApprovalState = {
  Approve: "APPROVE",
  Revoke: "REVOKE",
} as const;
export type ApprovalState = (typeof ApprovalState)[keyof typeof ApprovalState] | (string & {});

export const approvalStateSchema: EnumSchema<ApprovalState> = s.enumOf<ApprovalState>(ApprovalState);
