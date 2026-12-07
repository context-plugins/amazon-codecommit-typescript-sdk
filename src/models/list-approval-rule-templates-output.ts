import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListApprovalRuleTemplatesOutput = {
  /**
   * The names of all the approval rule templates found in the Amazon Web Services Region for your
   * Amazon Web Services account.
   */
  approvalRuleTemplateNames?: string[];
  /** An enumeration token that allows the operation to batch the next results of the operation. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listApprovalRuleTemplatesOutputSchema: Schema<ListApprovalRuleTemplatesOutput> =
  s.object<ListApprovalRuleTemplatesOutput>(
    {
      approvalRuleTemplateNames: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
