import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { approvalRuleTemplateSchema, type ApprovalRuleTemplate } from "./approval-rule-template.js";

export type CreateApprovalRuleTemplateOutput = {
  approvalRuleTemplate: ApprovalRuleTemplate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createApprovalRuleTemplateOutputSchema: Schema<CreateApprovalRuleTemplateOutput> =
  s.object<CreateApprovalRuleTemplateOutput>(
    {
      approvalRuleTemplate: approvalRuleTemplateSchema,
    },
    { additionalProperties: s.json() },
  );
