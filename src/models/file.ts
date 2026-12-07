import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileModeFileSchema, type FileModeFile } from "./file-mode-file.js";

export type File = {
  /** The blob ID that contains the file information. */
  blobId?: string;
  /** The fully qualified path to the file in the repository. */
  absolutePath?: string;
  /** The relative path of the file from the folder where the query originated. */
  relativePath?: string;
  /**
   * The extrapolated file mode permissions for the file. Valid values include EXECUTABLE and
   * NORMAL.
   */
  fileMode?: FileModeFile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSchema: Schema<File> = s.object<File>(
  {
    blobId: s.optional(s.string()),
    absolutePath: s.optional(s.string()),
    relativePath: s.optional(s.string()),
    fileMode: s.optional(s.lazy(() => fileModeFileSchema)),
  },
  { additionalProperties: s.json() },
);
