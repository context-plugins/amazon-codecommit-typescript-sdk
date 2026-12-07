import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListRepositoriesForApprovalRuleTemplateInput = {
  /**
   * The name of the approval rule template for which you want to list repositories that are
   * associated with that template.
   */
  approvalRuleTemplateName: string;
  /**
   * An enumeration token that, when provided in a request, returns the next batch of the results.
   */
  nextToken?: string;
  /** A non-zero, non-negative integer used to limit the number of returned results. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRepositoriesForApprovalRuleTemplateInputSchema: Schema<ListRepositoriesForApprovalRuleTemplateInput> =
  s.object<ListRepositoriesForApprovalRuleTemplateInput>(
    {
      approvalRuleTemplateName: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
