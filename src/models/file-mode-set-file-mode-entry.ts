import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The file mode for the file. */
export const FileModeSetFileModeEntry = {
  Executable: "EXECUTABLE",
  Normal: "NORMAL",
  Symlink: "SYMLINK",
} as const;
export type FileModeSetFileModeEntry =
  | (typeof FileModeSetFileModeEntry)[keyof typeof FileModeSetFileModeEntry]
  | (string & {});

export const fileModeSetFileModeEntrySchema: EnumSchema<FileModeSetFileModeEntry> =
  s.enumOf<FileModeSetFileModeEntry>(FileModeSetFileModeEntry);
