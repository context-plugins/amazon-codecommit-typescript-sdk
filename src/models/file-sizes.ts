import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FileSizes = {
  /** The size of a file in the source of a merge or pull request. */
  source?: number;
  /** The size of a file in the destination of a merge or pull request. */
  destination?: number;
  /** The size of a file in the base of a merge or pull request. */
  base?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSizesSchema: Schema<FileSizes> = s.object<FileSizes>(
  {
    source: s.optional(s.int()),
    destination: s.optional(s.int()),
    base: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
