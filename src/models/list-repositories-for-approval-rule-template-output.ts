import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListRepositoriesForApprovalRuleTemplateOutput = {
  /** A list of repository names that are associated with the specified approval rule template. */
  repositoryNames?: string[];
  /** An enumeration token that allows the operation to batch the next results of the operation. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRepositoriesForApprovalRuleTemplateOutputSchema: Schema<ListRepositoriesForApprovalRuleTemplateOutput> =
  s.object<ListRepositoriesForApprovalRuleTemplateOutput>(
    {
      repositoryNames: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
