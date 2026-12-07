import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateRepositoryEncryptionKeyInput = {
  /**
   * The name of the repository for which you want to update the KMS encryption key used to encrypt
   * and decrypt the repository.
   */
  repositoryName: string;
  /**
   * The ID of the encryption key. You can view the ID of an encryption key in the KMS console, or
   * use the KMS APIs to programmatically retrieve a key ID. For more information about acceptable
   * values for keyID, see KeyId in the Decrypt API description in the Key Management Service API
   * Reference.
   */
  kmsKeyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRepositoryEncryptionKeyInputSchema: Schema<UpdateRepositoryEncryptionKeyInput> =
  s.object<UpdateRepositoryEncryptionKeyInput>(
    {
      repositoryName: s.string(),
      kmsKeyId: s.string(),
    },
    { additionalProperties: s.json() },
  );
