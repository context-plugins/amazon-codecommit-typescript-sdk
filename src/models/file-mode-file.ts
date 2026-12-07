import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The extrapolated file mode permissions for the file. Valid values include EXECUTABLE and NORMAL.
 */
export const FileModeFile = {
  Executable: "EXECUTABLE",
  Normal: "NORMAL",
  Symlink: "SYMLINK",
} as const;
export type FileModeFile = (typeof FileModeFile)[keyof typeof FileModeFile] | (string & {});

export const fileModeFileSchema: EnumSchema<FileModeFile> = s.enumOf<FileModeFile>(FileModeFile);
