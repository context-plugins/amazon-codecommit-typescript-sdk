import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluatePullRequestApprovalRulesInput = {
  /** The system-generated ID of the pull request you want to evaluate. */
  pullRequestId: string;
  /**
   * The system-generated ID for the pull request revision. To retrieve the most recent revision ID
   * for a pull request, use GetPullRequest.
   */
  revisionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluatePullRequestApprovalRulesInputSchema: Schema<EvaluatePullRequestApprovalRulesInput> =
  s.object<EvaluatePullRequestApprovalRulesInput>(
    {
      pullRequestId: s.string(),
      revisionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
