import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema,
  type BatchDisassociateApprovalRuleTemplateFromRepositoriesError,
} from "./batch-disassociate-approval-rule-template-from-repositories-error.js";

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesOutput = {
  /** A list of repository names that have had their association with the template removed. */
  disassociatedRepositoryNames: string[];
  /**
   * A list of any errors that might have occurred while attempting to remove the association
   * between the template and the repositories.
   */
  errors: BatchDisassociateApprovalRuleTemplateFromRepositoriesError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema: Schema<BatchDisassociateApprovalRuleTemplateFromRepositoriesOutput> =
  s.object<BatchDisassociateApprovalRuleTemplateFromRepositoriesOutput>(
    {
      disassociatedRepositoryNames: s.array(s.string()),
      errors: s.array(s.lazy(() => batchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema)),
    },
    { additionalProperties: s.json() },
  );
