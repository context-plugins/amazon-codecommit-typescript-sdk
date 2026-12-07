import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BeforeCommitIdAndAfterCommitIdAreSameException = {
  /** Any message associated with the exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const beforeCommitIdAndAfterCommitIdAreSameExceptionSchema: Schema<BeforeCommitIdAndAfterCommitIdAreSameException> =
  s.object<BeforeCommitIdAndAfterCommitIdAreSameException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
