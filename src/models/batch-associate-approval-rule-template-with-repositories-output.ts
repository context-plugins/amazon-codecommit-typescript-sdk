import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema,
  type BatchAssociateApprovalRuleTemplateWithRepositoriesError,
} from "./batch-associate-approval-rule-template-with-repositories-error.js";

export type BatchAssociateApprovalRuleTemplateWithRepositoriesOutput = {
  /** A list of names of the repositories that have been associated with the template. */
  associatedRepositoryNames: string[];
  /**
   * A list of any errors that might have occurred while attempting to create the association
   * between the template and the repositories.
   */
  errors: BatchAssociateApprovalRuleTemplateWithRepositoriesError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema: Schema<BatchAssociateApprovalRuleTemplateWithRepositoriesOutput> =
  s.object<BatchAssociateApprovalRuleTemplateWithRepositoriesOutput>(
    {
      associatedRepositoryNames: s.array(s.string()),
      errors: s.array(s.lazy(() => batchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema)),
    },
    { additionalProperties: s.json() },
  );
