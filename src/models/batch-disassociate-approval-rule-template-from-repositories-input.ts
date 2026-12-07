import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesInput = {
  /** The name of the template that you want to disassociate from one or more repositories. */
  approvalRuleTemplateName: string;
  /**
   * The repository names that you want to disassociate from the approval rule template. The length
   * constraint limit is for each string in the array. The array itself can be empty.
   */
  repositoryNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema: Schema<BatchDisassociateApprovalRuleTemplateFromRepositoriesInput> =
  s.object<BatchDisassociateApprovalRuleTemplateFromRepositoriesInput>(
    {
      approvalRuleTemplateName: s.string(),
      repositoryNames: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
