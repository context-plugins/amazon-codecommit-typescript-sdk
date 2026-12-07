import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The file mode permissions of the blob. Valid file mode permissions are listed here. */
export const FileModePutFileInput = {
  Executable: "EXECUTABLE",
  Normal: "NORMAL",
  Symlink: "SYMLINK",
} as const;
export type FileModePutFileInput =
  | (typeof FileModePutFileInput)[keyof typeof FileModePutFileInput]
  | (string & {});

export const fileModePutFileInputSchema: EnumSchema<FileModePutFileInput> =
  s.enumOf<FileModePutFileInput>(FileModePutFileInput);
