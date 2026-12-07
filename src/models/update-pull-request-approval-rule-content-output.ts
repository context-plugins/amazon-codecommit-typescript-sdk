import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { approvalRuleSchema, type ApprovalRule } from "./approval-rule.js";

export type UpdatePullRequestApprovalRuleContentOutput = {
  approvalRule: ApprovalRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePullRequestApprovalRuleContentOutputSchema: Schema<UpdatePullRequestApprovalRuleContentOutput> =
  s.object<UpdatePullRequestApprovalRuleContentOutput>(
    {
      approvalRule: approvalRuleSchema,
    },
    { additionalProperties: s.json() },
  );
