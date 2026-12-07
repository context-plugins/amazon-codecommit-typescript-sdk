import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The file mode permissions of the blob that cotains information about the symbolic link. */
export const FileModeSymbolicLink = {
  Executable: "EXECUTABLE",
  Normal: "NORMAL",
  Symlink: "SYMLINK",
} as const;
export type FileModeSymbolicLink =
  | (typeof FileModeSymbolicLink)[keyof typeof FileModeSymbolicLink]
  | (string & {});

export const fileModeSymbolicLinkSchema: EnumSchema<FileModeSymbolicLink> =
  s.enumOf<FileModeSymbolicLink>(FileModeSymbolicLink);
