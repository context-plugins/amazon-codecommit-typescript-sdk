import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  originApprovalRuleTemplateSchema,
  type OriginApprovalRuleTemplate,
} from "./origin-approval-rule-template.js";

export type ApprovalRule = {
  /** The system-generated ID of the approval rule. */
  approvalRuleId?: string;
  /** The name of the approval rule. */
  approvalRuleName?: string;
  /** The content of the approval rule. */
  approvalRuleContent?: string;
  /** The SHA-256 hash signature for the content of the approval rule. */
  ruleContentSha256?: string;
  /** The date the approval rule was most recently changed, in timestamp format. */
  lastModifiedDate?: Date;
  /** The date the approval rule was created, in timestamp format. */
  creationDate?: Date;
  /**
   * The Amazon Resource Name (ARN) of the user who made the most recent changes to the approval
   * rule.
   */
  lastModifiedUser?: string;
  originApprovalRuleTemplate?: OriginApprovalRuleTemplate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const approvalRuleSchema: Schema<ApprovalRule> = s.object<ApprovalRule>(
  {
    approvalRuleId: s.optional(s.string()),
    approvalRuleName: s.optional(s.string()),
    approvalRuleContent: s.optional(s.string()),
    ruleContentSha256: s.optional(s.string()),
    lastModifiedDate: s.optional(s.dateTime()),
    creationDate: s.optional(s.dateTime()),
    lastModifiedUser: s.optional(s.string()),
    originApprovalRuleTemplate: s.optional(s.lazy(() => originApprovalRuleTemplateSchema)),
  },
  { additionalProperties: s.json() },
);
