import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OriginApprovalRuleTemplate = {
  /** The ID of the template that created the approval rule. */
  approvalRuleTemplateId?: string;
  /** The name of the template that created the approval rule. */
  approvalRuleTemplateName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const originApprovalRuleTemplateSchema: Schema<OriginApprovalRuleTemplate> =
  s.object<OriginApprovalRuleTemplate>(
    {
      approvalRuleTemplateId: s.optional(s.string()),
      approvalRuleTemplateName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
