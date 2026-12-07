import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorCodeSchema, type ErrorCode } from "./error-code.js";

export type BatchGetRepositoriesError = {
  /** The ID of a repository that either could not be found or was not in a valid state. */
  repositoryId?: string;
  /** The name of a repository that either could not be found or was not in a valid state. */
  repositoryName?: string;
  /** An error code that specifies the type of failure. */
  errorCode?: ErrorCode;
  /**
   * An error message that provides detail about why the repository either was not found or was not
   * in a valid state.
   */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetRepositoriesErrorSchema: Schema<BatchGetRepositoriesError> =
  s.object<BatchGetRepositoriesError>(
    {
      repositoryId: s.optional(s.string()),
      repositoryName: s.optional(s.string()),
      errorCode: s.optional(s.lazy(() => errorCodeSchema)),
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
