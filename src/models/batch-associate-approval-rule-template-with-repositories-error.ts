import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchAssociateApprovalRuleTemplateWithRepositoriesError = {
  /** The name of the repository where the association was not made. */
  repositoryName?: string;
  /** An error code that specifies whether the repository name was not valid or not found. */
  errorCode?: string;
  /**
   * An error message that provides details about why the repository name was not found or not
   * valid.
   */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema: Schema<BatchAssociateApprovalRuleTemplateWithRepositoriesError> =
  s.object<BatchAssociateApprovalRuleTemplateWithRepositoriesError>(
    {
      repositoryName: s.optional(s.string()),
      errorCode: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
