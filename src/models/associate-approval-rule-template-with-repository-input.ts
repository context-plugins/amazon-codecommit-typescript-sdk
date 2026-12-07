import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateApprovalRuleTemplateWithRepositoryInput = {
  /** The name for the approval rule template. */
  approvalRuleTemplateName: string;
  /** The name of the repository that you want to associate with the template. */
  repositoryName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateApprovalRuleTemplateWithRepositoryInputSchema: Schema<AssociateApprovalRuleTemplateWithRepositoryInput> =
  s.object<AssociateApprovalRuleTemplateWithRepositoryInput>(
    {
      approvalRuleTemplateName: s.string(),
      repositoryName: s.string(),
    },
    { additionalProperties: s.json() },
  );
