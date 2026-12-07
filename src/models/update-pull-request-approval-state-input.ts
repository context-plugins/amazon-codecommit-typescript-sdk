import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  approvalStateUpdatePullRequestApprovalStateInputSchema,
  type ApprovalStateUpdatePullRequestApprovalStateInput,
} from "./approval-state-update-pull-request-approval-state-input.js";

export type UpdatePullRequestApprovalStateInput = {
  /** The system-generated ID of the pull request. */
  pullRequestId: string;
  /** The system-generated ID of the revision. */
  revisionId: string;
  /** The approval state to associate with the user on the pull request. */
  approvalState: ApprovalStateUpdatePullRequestApprovalStateInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePullRequestApprovalStateInputSchema: Schema<UpdatePullRequestApprovalStateInput> =
  s.object<UpdatePullRequestApprovalStateInput>(
    {
      pullRequestId: s.string(),
      revisionId: s.string(),
      approvalState: approvalStateUpdatePullRequestApprovalStateInputSchema,
    },
    { additionalProperties: s.json() },
  );
