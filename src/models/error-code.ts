import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** An error code that specifies the type of failure. */
export const ErrorCode = {
  EncryptionIntegrityChecksFailedException: "EncryptionIntegrityChecksFailedException",
  EncryptionKeyAccessDeniedException: "EncryptionKeyAccessDeniedException",
  EncryptionKeyDisabledException: "EncryptionKeyDisabledException",
  EncryptionKeyNotFoundException: "EncryptionKeyNotFoundException",
  EncryptionKeyUnavailableException: "EncryptionKeyUnavailableException",
  RepositoryDoesNotExistException: "RepositoryDoesNotExistException",
} as const;
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode] | (string & {});

export const errorCodeSchema: EnumSchema<ErrorCode> = s.enumOf<ErrorCode>(ErrorCode);
