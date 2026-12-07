import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApprovalRuleTemplate = {
  /** The system-generated ID of the approval rule template. */
  approvalRuleTemplateId?: string;
  /** The name of the approval rule template. */
  approvalRuleTemplateName?: string;
  /** The description of the approval rule template. */
  approvalRuleTemplateDescription?: string;
  /** The content of the approval rule template. */
  approvalRuleTemplateContent?: string;
  /** The SHA-256 hash signature for the content of the approval rule template. */
  ruleContentSha256?: string;
  /** The date the approval rule template was most recently changed, in timestamp format. */
  lastModifiedDate?: Date;
  /** The date the approval rule template was created, in timestamp format. */
  creationDate?: Date;
  /**
   * The Amazon Resource Name (ARN) of the user who made the most recent changes to the approval
   * rule template.
   */
  lastModifiedUser?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const approvalRuleTemplateSchema: Schema<ApprovalRuleTemplate> = s.object<ApprovalRuleTemplate>(
  {
    approvalRuleTemplateId: s.optional(s.string()),
    approvalRuleTemplateName: s.optional(s.string()),
    approvalRuleTemplateDescription: s.optional(s.string()),
    approvalRuleTemplateContent: s.optional(s.string()),
    ruleContentSha256: s.optional(s.string()),
    lastModifiedDate: s.optional(s.dateTime()),
    creationDate: s.optional(s.dateTime()),
    lastModifiedUser: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
