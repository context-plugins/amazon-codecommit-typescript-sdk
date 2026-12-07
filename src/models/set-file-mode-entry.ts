import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fileModeSetFileModeEntrySchema,
  type FileModeSetFileModeEntry,
} from "./file-mode-set-file-mode-entry.js";

export type SetFileModeEntry = {
  /** The full path to the file, including the name of the file. */
  filePath: string;
  /** The file mode for the file. */
  fileMode: FileModeSetFileModeEntry;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setFileModeEntrySchema: Schema<SetFileModeEntry> = s.object<SetFileModeEntry>(
  {
    filePath: s.string(),
    fileMode: fileModeSetFileModeEntrySchema,
  },
  { additionalProperties: s.json() },
);
