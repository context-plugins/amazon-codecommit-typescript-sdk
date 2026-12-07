import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRepositoryInput = {
  /**
   * The name of the new repository to be created. The repository name must be unique across the
   * calling Amazon Web Services account. Repository names are limited to 100 alphanumeric, dash,
   * and underscore characters, and cannot include certain characters. For more information about
   * the limits on repository names, see Quotas in the CodeCommit User Guide. The suffix .git is
   * prohibited.
   */
  repositoryName: string;
  /**
   * A comment or description about the new repository. The description field for a repository
   * accepts all HTML characters and all valid Unicode characters. Applications that do not
   * HTML-encode the description and display it in a webpage can expose users to potentially
   * malicious code. Make sure that you HTML-encode the description field in any application that
   * uses this API to display the repository description on a webpage.
   */
  repositoryDescription?: string;
  /** One or more tag key-value pairs to use when tagging this repository. */
  tags?: Record<string, string>;
  /**
   * The ID of the encryption key. You can view the ID of an encryption key in the KMS console, or
   * use the KMS APIs to programmatically retrieve a key ID. For more information about acceptable
   * values for kmsKeyID, see KeyId in the Decrypt API description in the Key Management Service API
   * Reference. If no key is specified, the default aws/codecommit Amazon Web Services managed key
   * is used.
   */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRepositoryInputSchema: Schema<CreateRepositoryInput> = s.object<CreateRepositoryInput>(
  {
    repositoryName: s.string(),
    repositoryDescription: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    kmsKeyId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
