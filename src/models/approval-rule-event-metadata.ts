import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApprovalRuleEventMetadata = {
  /** The name of the approval rule. */
  approvalRuleName?: string;
  /** The system-generated ID of the approval rule. */
  approvalRuleId?: string;
  /** The content of the approval rule. */
  approvalRuleContent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const approvalRuleEventMetadataSchema: Schema<ApprovalRuleEventMetadata> =
  s.object<ApprovalRuleEventMetadata>(
    {
      approvalRuleName: s.optional(s.string()),
      approvalRuleId: s.optional(s.string()),
      approvalRuleContent: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
