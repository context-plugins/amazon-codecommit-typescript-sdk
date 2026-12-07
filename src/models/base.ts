import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The file mode of a file in the base of a merge or pull request. */
export const Base = {
  Executable: "EXECUTABLE",
  Normal: "NORMAL",
  Symlink: "SYMLINK",
} as const;
export type Base = (typeof Base)[keyof typeof Base] | (string & {});

export const baseSchema: EnumSchema<Base> = s.enumOf<Base>(Base);
