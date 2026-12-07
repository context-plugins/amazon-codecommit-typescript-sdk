import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SourceFileSpecifier = {
  /** The full path to the file, including the name of the file. */
  filePath: string;
  /** Whether to remove the source file from the parent commit. */
  isMove?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceFileSpecifierSchema: Schema<SourceFileSpecifier> = s.object<SourceFileSpecifier>(
  {
    filePath: s.string(),
    isMove: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
