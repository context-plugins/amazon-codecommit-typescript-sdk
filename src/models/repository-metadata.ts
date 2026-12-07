import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RepositoryMetadata = {
  /** The ID of the Amazon Web Services account associated with the repository. */
  accountId?: string;
  /** The ID of the repository. */
  repositoryId?: string;
  /** The repository's name. */
  repositoryName?: string;
  /** A comment or description about the repository. */
  repositoryDescription?: string;
  /** The repository's default branch name. */
  defaultBranch?: string;
  /** The date and time the repository was last modified, in timestamp format. */
  lastModifiedDate?: Date;
  /** The date and time the repository was created, in timestamp format. */
  creationDate?: Date;
  /** The URL to use for cloning the repository over HTTPS. */
  cloneUrlHttp?: string;
  /** The URL to use for cloning the repository over SSH. */
  cloneUrlSsh?: string;
  /** The Amazon Resource Name (ARN) of the repository. */
  arn?: string;
  /**
   * The ID of the Key Management Service encryption key used to encrypt and decrypt the repository.
   */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const repositoryMetadataSchema: Schema<RepositoryMetadata> = s.object<RepositoryMetadata>(
  {
    accountId: s.optional(s.string()),
    repositoryId: s.optional(s.string()),
    repositoryName: s.optional(s.string()),
    repositoryDescription: s.optional(s.string()),
    defaultBranch: s.optional(s.string()),
    lastModifiedDate: s.optional(s.dateTime()),
    creationDate: s.optional(s.dateTime()),
    cloneUrlHttp: s.optional(s.string()),
    cloneUrlSsh: s.optional(s.string()),
    arn: s.optional(s.string()),
    kmsKeyId: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
    },
  },
  { additionalProperties: s.json() },
);
