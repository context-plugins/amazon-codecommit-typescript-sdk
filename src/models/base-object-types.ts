import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the object in the base commit of the merge. */
export const BaseObjectTypes = {
  File: "FILE",
  Directory: "DIRECTORY",
  GitLink: "GIT_LINK",
  SymbolicLink: "SYMBOLIC_LINK",
} as const;
export type BaseObjectTypes = (typeof BaseObjectTypes)[keyof typeof BaseObjectTypes] | (string & {});

export const baseObjectTypesSchema: EnumSchema<BaseObjectTypes> = s.enumOf<BaseObjectTypes>(BaseObjectTypes);
