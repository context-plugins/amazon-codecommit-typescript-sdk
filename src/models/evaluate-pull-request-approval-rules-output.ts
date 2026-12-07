import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationSchema, type Evaluation } from "./evaluation.js";

export type EvaluatePullRequestApprovalRulesOutput = {
  evaluation: Evaluation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluatePullRequestApprovalRulesOutputSchema: Schema<EvaluatePullRequestApprovalRulesOutput> =
  s.object<EvaluatePullRequestApprovalRulesOutput>(
    {
      evaluation: evaluationSchema,
    },
    { additionalProperties: s.json() },
  );
