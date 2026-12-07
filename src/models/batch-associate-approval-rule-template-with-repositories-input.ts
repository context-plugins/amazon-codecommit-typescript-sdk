import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchAssociateApprovalRuleTemplateWithRepositoriesInput = {
  /** The name of the template you want to associate with one or more repositories. */
  approvalRuleTemplateName: string;
  /**
   * The names of the repositories you want to associate with the template. The length constraint
   * limit is for each string in the array. The array itself can be empty.
   */
  repositoryNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchAssociateApprovalRuleTemplateWithRepositoriesInputSchema: Schema<BatchAssociateApprovalRuleTemplateWithRepositoriesInput> =
  s.object<BatchAssociateApprovalRuleTemplateWithRepositoriesInput>(
    {
      approvalRuleTemplateName: s.string(),
      repositoryNames: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
