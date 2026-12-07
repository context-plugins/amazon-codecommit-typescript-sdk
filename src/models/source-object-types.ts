import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the object in the source branch. */
export const SourceObjectTypes = {
  File: "FILE",
  Directory: "DIRECTORY",
  GitLink: "GIT_LINK",
  SymbolicLink: "SYMBOLIC_LINK",
} as const;
export type SourceObjectTypes = (typeof SourceObjectTypes)[keyof typeof SourceObjectTypes] | (string & {});

export const sourceObjectTypesSchema: EnumSchema<SourceObjectTypes> =
  s.enumOf<SourceObjectTypes>(SourceObjectTypes);
