import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateApprovalRuleTemplateFromRepositoryInput = {
  /** The name of the approval rule template to disassociate from a specified repository. */
  approvalRuleTemplateName: string;
  /** The name of the repository you want to disassociate from the template. */
  repositoryName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateApprovalRuleTemplateFromRepositoryInputSchema: Schema<DisassociateApprovalRuleTemplateFromRepositoryInput> =
  s.object<DisassociateApprovalRuleTemplateFromRepositoryInput>(
    {
      approvalRuleTemplateName: s.string(),
      repositoryName: s.string(),
    },
    { additionalProperties: s.json() },
  );
