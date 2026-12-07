import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CommentDeletedException = {
  /** Any message associated with the exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commentDeletedExceptionSchema: Schema<CommentDeletedException> =
  s.object<CommentDeletedException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
