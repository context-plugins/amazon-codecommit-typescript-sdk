import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IsBinaryFile = {
  /** The binary or non-binary status of file in the source of a merge or pull request. */
  source?: boolean;
  /** The binary or non-binary status of a file in the destination of a merge or pull request. */
  destination?: boolean;
  /** The binary or non-binary status of a file in the base of a merge or pull request. */
  base?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const isBinaryFileSchema: Schema<IsBinaryFile> = s.object<IsBinaryFile>(
  {
    source: s.optional(s.boolean()),
    destination: s.optional(s.boolean()),
    base: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
