import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchDescribeMergeConflictsError = {
  /** The path to the file. */
  filePath: string;
  /** The name of the exception. */
  exceptionName: string;
  /** The message provided by the exception. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDescribeMergeConflictsErrorSchema: Schema<BatchDescribeMergeConflictsError> =
  s.object<BatchDescribeMergeConflictsError>(
    {
      filePath: s.string(),
      exceptionName: s.string(),
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
