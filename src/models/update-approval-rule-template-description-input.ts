import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateApprovalRuleTemplateDescriptionInput = {
  /** The name of the template for which you want to update the description. */
  approvalRuleTemplateName: string;
  /** The updated description of the approval rule template. */
  approvalRuleTemplateDescription: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApprovalRuleTemplateDescriptionInputSchema: Schema<UpdateApprovalRuleTemplateDescriptionInput> =
  s.object<UpdateApprovalRuleTemplateDescriptionInput>(
    {
      approvalRuleTemplateName: s.string(),
      approvalRuleTemplateDescription: s.string(),
    },
    { additionalProperties: s.json() },
  );
