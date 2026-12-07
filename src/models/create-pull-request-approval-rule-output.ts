import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { approvalRuleSchema, type ApprovalRule } from "./approval-rule.js";

export type CreatePullRequestApprovalRuleOutput = {
  approvalRule: ApprovalRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPullRequestApprovalRuleOutputSchema: Schema<CreatePullRequestApprovalRuleOutput> =
  s.object<CreatePullRequestApprovalRuleOutput>(
    {
      approvalRule: approvalRuleSchema,
    },
    { additionalProperties: s.json() },
  );
