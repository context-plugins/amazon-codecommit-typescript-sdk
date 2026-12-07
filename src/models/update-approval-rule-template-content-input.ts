import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateApprovalRuleTemplateContentInput = {
  /** The name of the approval rule template where you want to update the content of the rule. */
  approvalRuleTemplateName: string;
  /**
   * The content that replaces the existing content of the rule. Content statements must be
   * complete. You cannot provide only the changes.
   */
  newRuleContent: string;
  /**
   * The SHA-256 hash signature for the content of the approval rule. You can retrieve this
   * information by using GetPullRequest.
   */
  existingRuleContentSha256?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateApprovalRuleTemplateContentInputSchema: Schema<UpdateApprovalRuleTemplateContentInput> =
  s.object<UpdateApprovalRuleTemplateContentInput>(
    {
      approvalRuleTemplateName: s.string(),
      newRuleContent: s.string(),
      existingRuleContentSha256: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
