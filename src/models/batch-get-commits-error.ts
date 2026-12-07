import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetCommitsError = {
  /** A commit ID that either could not be found or was not in a valid format. */
  commitId?: string;
  /** An error code that specifies whether the commit ID was not valid or not found. */
  errorCode?: string;
  /**
   * An error message that provides detail about why the commit ID either was not found or was not
   * valid.
   */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetCommitsErrorSchema: Schema<BatchGetCommitsError> = s.object<BatchGetCommitsError>(
  {
    commitId: s.optional(s.string()),
    errorCode: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
