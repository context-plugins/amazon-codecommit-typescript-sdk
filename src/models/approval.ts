import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { approvalStateSchema, type ApprovalState } from "./approval-state.js";

export type Approval = {
  /** The Amazon Resource Name (ARN) of the user. */
  userArn?: string;
  /** The state of the approval, APPROVE or REVOKE. REVOKE states are not stored. */
  approvalState?: ApprovalState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const approvalSchema: Schema<Approval> = s.object<Approval>(
  {
    userArn: s.optional(s.string()),
    approvalState: s.optional(s.lazy(() => approvalStateSchema)),
  },
  { additionalProperties: s.json() },
);
