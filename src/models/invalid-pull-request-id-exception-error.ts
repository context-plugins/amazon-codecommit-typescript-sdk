import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidPullRequestIdExceptionError = {
  /** Any message associated with the exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidPullRequestIdExceptionErrorSchema: Schema<InvalidPullRequestIdExceptionError> =
  s.object<InvalidPullRequestIdExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
