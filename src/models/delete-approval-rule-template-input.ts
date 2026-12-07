import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteApprovalRuleTemplateInput = {
  /** The name of the approval rule template to delete. */
  approvalRuleTemplateName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteApprovalRuleTemplateInputSchema: Schema<DeleteApprovalRuleTemplateInput> =
  s.object<DeleteApprovalRuleTemplateInput>(
    {
      approvalRuleTemplateName: s.string(),
    },
    { additionalProperties: s.json() },
  );
