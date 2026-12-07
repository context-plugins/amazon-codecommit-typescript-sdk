import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePullRequestApprovalRuleOutput = {
  /**
   * The ID of the deleted approval rule. If the approval rule was deleted in an earlier API call,
   * the response is 200 OK without content.
   */
  approvalRuleId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePullRequestApprovalRuleOutputSchema: Schema<DeletePullRequestApprovalRuleOutput> =
  s.object<DeletePullRequestApprovalRuleOutput>(
    {
      approvalRuleId: s.string(),
    },
    { additionalProperties: s.json() },
  );
