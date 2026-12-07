import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateApprovalRuleTemplateInput = {
  /**
   * The name of the approval rule template. Provide descriptive names, because this name is applied
   * to the approval rules created automatically in associated repositories.
   */
  approvalRuleTemplateName: string;
  /**
   * The content of the approval rule that is created on pull requests in associated repositories.
   * If you specify one or more destination references (branches), approval rules are created in an
   * associated repository only if their destination references (branches) match those specified in
   * the template. When you create the content of the approval rule template, you can specify
   * approvers in an approval pool in one of two ways: CodeCommitApprovers: This option only
   * requires an Amazon Web Services account and a resource. It can be used for both IAM users and
   * federated access users whose name matches the
   */
  approvalRuleTemplateContent: string;
  /**
   * The description of the approval rule template. Consider providing a description that explains
   * what this template does and when it might be appropriate to associate it with repositories.
   */
  approvalRuleTemplateDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createApprovalRuleTemplateInputSchema: Schema<CreateApprovalRuleTemplateInput> =
  s.object<CreateApprovalRuleTemplateInput>(
    {
      approvalRuleTemplateName: s.string(),
      approvalRuleTemplateContent: s.string(),
      approvalRuleTemplateDescription: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
