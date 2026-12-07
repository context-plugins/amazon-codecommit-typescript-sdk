import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateApprovalRuleTemplateNameInput = {
  /** The current name of the approval rule template. */
  oldApprovalRuleTemplateName: string;
  /** The new name you want to apply to the approval rule template. */
  newApprovalRuleTemplateName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApprovalRuleTemplateNameInputSchema: Schema<UpdateApprovalRuleTemplateNameInput> =
  s.object<UpdateApprovalRuleTemplateNameInput>(
    {
      oldApprovalRuleTemplateName: s.string(),
      newApprovalRuleTemplateName: s.string(),
    },
    { additionalProperties: s.json() },
  );
