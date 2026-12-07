import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Evaluation = {
  /** Whether the state of the pull request is approved. */
  approved?: boolean;
  /**
   * Whether the approval rule requirements for the pull request have been overridden and no longer
   * need to be met.
   */
  overridden?: boolean;
  /** The names of the approval rules that have had their conditions met. */
  approvalRulesSatisfied?: string[];
  /** The names of the approval rules that have not had their conditions met. */
  approvalRulesNotSatisfied?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationSchema: Schema<Evaluation> = s.object<Evaluation>(
  {
    approved: s.optional(s.boolean()),
    overridden: s.optional(s.boolean()),
    approvalRulesSatisfied: s.optional(s.array(s.string())),
    approvalRulesNotSatisfied: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
