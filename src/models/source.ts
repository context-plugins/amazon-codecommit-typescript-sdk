import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The file mode of a file in the source of a merge or pull request. */
export const Source = {
  Executable: "EXECUTABLE",
  Normal: "NORMAL",
  Symlink: "SYMLINK",
} as const;
export type Source = (typeof Source)[keyof typeof Source] | (string & {});

export const sourceSchema: EnumSchema<Source> = s.enumOf<Source>(Source);
