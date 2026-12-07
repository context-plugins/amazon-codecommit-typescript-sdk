import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type DiffChange = {
  /**
   * The type of change for this line. Possible values: CONTEXT – Unchanged line included for
   * surrounding context. ADD – Line added in the after blob. DELETE – Line removed from the before
   * blob.
   */
  type?: Type;
  /** The 1-based line number in the before blob. This field is omitted for ADD lines. */
  beforeLineNumber?: number;
  /** The 1-based line number in the after blob. This field is omitted for DELETE lines. */
  afterLineNumber?: number;
  /** The text content of the line, without the trailing newline. */
  content?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const diffChangeSchema: Schema<DiffChange> = s.object<DiffChange>(
  {
    type: s.optional(s.lazy(() => typeSchema)),
    beforeLineNumber: s.optional(s.int()),
    afterLineNumber: s.optional(s.int()),
    content: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
