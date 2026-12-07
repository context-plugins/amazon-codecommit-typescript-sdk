import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deleteFileEntrySchema, type DeleteFileEntry } from "./delete-file-entry.js";
import { replaceContentEntrySchema, type ReplaceContentEntry } from "./replace-content-entry.js";
import { setFileModeEntrySchema, type SetFileModeEntry } from "./set-file-mode-entry.js";

export type ConflictResolution = {
  /** Files to have content replaced as part of the merge conflict resolution. */
  replaceContents?: ReplaceContentEntry[];
  /** Files to be deleted as part of the merge conflict resolution. */
  deleteFiles?: DeleteFileEntry[];
  /** File modes that are set as part of the merge conflict resolution. */
  setFileModes?: SetFileModeEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conflictResolutionSchema: Schema<ConflictResolution> = s.object<ConflictResolution>(
  {
    replaceContents: s.optional(s.array(s.lazy(() => replaceContentEntrySchema))),
    deleteFiles: s.optional(s.array(s.lazy(() => deleteFileEntrySchema))),
    setFileModes: s.optional(s.array(s.lazy(() => setFileModeEntrySchema))),
  },
  { additionalProperties: s.json() },
);
