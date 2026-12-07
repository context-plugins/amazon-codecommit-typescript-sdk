import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { approvalRuleTemplateSchema, type ApprovalRuleTemplate } from "./approval-rule-template.js";

export type UpdateApprovalRuleTemplateDescriptionOutput = {
  approvalRuleTemplate: ApprovalRuleTemplate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApprovalRuleTemplateDescriptionOutputSchema: Schema<UpdateApprovalRuleTemplateDescriptionOutput> =
  s.object<UpdateApprovalRuleTemplateDescriptionOutput>(
    {
      approvalRuleTemplate: approvalRuleTemplateSchema,
    },
    { additionalProperties: s.json() },
  );
