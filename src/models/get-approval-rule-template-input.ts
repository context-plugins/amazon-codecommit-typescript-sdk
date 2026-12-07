import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetApprovalRuleTemplateInput = {
  /** The name of the approval rule template for which you want to get information. */
  approvalRuleTemplateName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getApprovalRuleTemplateInputSchema: Schema<GetApprovalRuleTemplateInput> =
  s.object<GetApprovalRuleTemplateInput>(
    {
      approvalRuleTemplateName: s.string(),
    },
    { additionalProperties: s.json() },
  );
