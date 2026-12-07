import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relativeFileVersionSchema, type RelativeFileVersion } from "./relative-file-version.js";

export type Location = {
  /** The name of the file being compared, including its extension and subdirectory, if any. */
  filePath?: string;
  /** The position of a change in a compared file, in line number format. */
  filePosition?: number;
  /**
   * In a comparison of commits or a pull request, whether the change is in the before or after of
   * that comparison.
   */
  relativeFileVersion?: RelativeFileVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const locationSchema: Schema<Location> = s.object<Location>(
  {
    filePath: s.optional(s.string()),
    filePosition: s.optional(s.int()),
    relativeFileVersion: s.optional(s.lazy(() => relativeFileVersionSchema)),
  },
  { additionalProperties: s.json() },
);
