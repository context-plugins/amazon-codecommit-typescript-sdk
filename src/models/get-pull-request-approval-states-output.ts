import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { approvalSchema, type Approval } from "./approval.js";

export type GetPullRequestApprovalStatesOutput = {
  /** Information about users who have approved the pull request. */
  approvals?: Approval[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPullRequestApprovalStatesOutputSchema: Schema<GetPullRequestApprovalStatesOutput> =
  s.object<GetPullRequestApprovalStatesOutput>(
    {
      approvals: s.optional(s.array(s.lazy(() => approvalSchema))),
    },
    { additionalProperties: s.json() },
  );
