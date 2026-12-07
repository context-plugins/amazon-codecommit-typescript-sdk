import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePullRequestApprovalRuleInput = {
  /**
   * The system-generated ID of the pull request that contains the approval rule you want to delete.
   */
  pullRequestId: string;
  /** The name of the approval rule you want to delete. */
  approvalRuleName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePullRequestApprovalRuleInputSchema: Schema<DeletePullRequestApprovalRuleInput> =
  s.object<DeletePullRequestApprovalRuleInput>(
    {
      pullRequestId: s.string(),
      approvalRuleName: s.string(),
    },
    { additionalProperties: s.json() },
  );
