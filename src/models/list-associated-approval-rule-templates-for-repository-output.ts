import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListAssociatedApprovalRuleTemplatesForRepositoryOutput = {
  /** The names of all approval rule templates associated with the repository. */
  approvalRuleTemplateNames?: string[];
  /** An enumeration token that allows the operation to batch the next results of the operation. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssociatedApprovalRuleTemplatesForRepositoryOutputSchema: Schema<ListAssociatedApprovalRuleTemplatesForRepositoryOutput> =
  s.object<ListAssociatedApprovalRuleTemplatesForRepositoryOutput>(
    {
      approvalRuleTemplateNames: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
