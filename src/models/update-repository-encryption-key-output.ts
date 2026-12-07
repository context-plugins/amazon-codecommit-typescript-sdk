import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateRepositoryEncryptionKeyOutput = {
  /** The ID of the repository. */
  repositoryId?: string;
  /** The ID of the encryption key. */
  kmsKeyId?: string;
  /** The ID of the encryption key formerly used to encrypt and decrypt the repository. */
  originalKmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRepositoryEncryptionKeyOutputSchema: Schema<UpdateRepositoryEncryptionKeyOutput> =
  s.object<UpdateRepositoryEncryptionKeyOutput>(
    {
      repositoryId: s.optional(s.string()),
      kmsKeyId: s.optional(s.string()),
      originalKmsKeyId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
