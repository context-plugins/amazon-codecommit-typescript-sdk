import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The replacement type to use when determining how to resolve the conflict. */
export const ReplacementType = {
  KeepBase: "KEEP_BASE",
  KeepSource: "KEEP_SOURCE",
  KeepDestination: "KEEP_DESTINATION",
  UseNewContent: "USE_NEW_CONTENT",
} as const;
export type ReplacementType = (typeof ReplacementType)[keyof typeof ReplacementType] | (string & {});

export const replacementTypeSchema: EnumSchema<ReplacementType> = s.enumOf<ReplacementType>(ReplacementType);
