import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesError = {
  /**
   * The name of the repository where the association with the template was not able to be removed.
   */
  repositoryName?: string;
  /** An error code that specifies whether the repository name was not valid or not found. */
  errorCode?: string;
  /**
   * An error message that provides details about why the repository name was either not found or
   * not valid.
   */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema: Schema<BatchDisassociateApprovalRuleTemplateFromRepositoriesError> =
  s.object<BatchDisassociateApprovalRuleTemplateFromRepositoriesError>(
    {
      repositoryName: s.optional(s.string()),
      errorCode: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
