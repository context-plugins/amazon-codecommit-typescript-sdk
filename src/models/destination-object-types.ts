import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the object in the destination branch. */
export const DestinationObjectTypes = {
  File: "FILE",
  Directory: "DIRECTORY",
  GitLink: "GIT_LINK",
  SymbolicLink: "SYMBOLIC_LINK",
} as const;
export type DestinationObjectTypes =
  | (typeof DestinationObjectTypes)[keyof typeof DestinationObjectTypes]
  | (string & {});

export const destinationObjectTypesSchema: EnumSchema<DestinationObjectTypes> =
  s.enumOf<DestinationObjectTypes>(DestinationObjectTypes);
