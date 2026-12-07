import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * In a comparison of commits or a pull request, whether the change is in the before or after of
 * that comparison.
 */
export const RelativeFileVersion = {
  Before: "BEFORE",
  After: "AFTER",
} as const;
export type RelativeFileVersion =
  | (typeof RelativeFileVersion)[keyof typeof RelativeFileVersion]
  | (string & {});

export const relativeFileVersionSchema: EnumSchema<RelativeFileVersion> =
  s.enumOf<RelativeFileVersion>(RelativeFileVersion);
