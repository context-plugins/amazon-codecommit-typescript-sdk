import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of change for this line. Possible values: CONTEXT – Unchanged line included for
 * surrounding context. ADD – Line added in the after blob. DELETE – Line removed from the before
 * blob.
 */
export const Type = {
  Context: "CONTEXT",
  Add: "ADD",
  Delete: "DELETE",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
