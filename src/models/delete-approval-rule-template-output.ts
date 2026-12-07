import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteApprovalRuleTemplateOutput = {
  /**
   * The system-generated ID of the deleted approval rule template. If the template has been
   * previously deleted, the only response is a 200 OK.
   */
  approvalRuleTemplateId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteApprovalRuleTemplateOutputSchema: Schema<DeleteApprovalRuleTemplateOutput> =
  s.object<DeleteApprovalRuleTemplateOutput>(
    {
      approvalRuleTemplateId: s.string(),
    },
    { additionalProperties: s.json() },
  );
