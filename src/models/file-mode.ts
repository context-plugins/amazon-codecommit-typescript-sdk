import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The extrapolated file mode permissions for the file. Valid values include EXECUTABLE and NORMAL.
 */
export const FileMode = {
  Executable: "EXECUTABLE",
  Normal: "NORMAL",
  Symlink: "SYMLINK",
} as const;
export type FileMode = (typeof FileMode)[keyof typeof FileMode] | (string & {});

export const fileModeSchema: EnumSchema<FileMode> = s.enumOf<FileMode>(FileMode);
