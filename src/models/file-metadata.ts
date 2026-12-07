import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileModeSchema, type FileMode } from "./file-mode.js";

export type FileMetadata = {
  /** The full path to the file to be added or updated, including the name of the file. */
  absolutePath?: string;
  /** The blob ID that contains the file information. */
  blobId?: string;
  /**
   * The extrapolated file mode permissions for the file. Valid values include EXECUTABLE and
   * NORMAL.
   */
  fileMode?: FileMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileMetadataSchema: Schema<FileMetadata> = s.object<FileMetadata>(
  {
    absolutePath: s.optional(s.string()),
    blobId: s.optional(s.string()),
    fileMode: s.optional(s.lazy(() => fileModeSchema)),
  },
  { additionalProperties: s.json() },
);
