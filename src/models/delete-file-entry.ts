import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteFileEntry = {
  /** The full path of the file to be deleted, including the name of the file. */
  filePath: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFileEntrySchema: Schema<DeleteFileEntry> = s.object<DeleteFileEntry>(
  {
    filePath: s.string(),
  },
  { additionalProperties: s.json() },
);
