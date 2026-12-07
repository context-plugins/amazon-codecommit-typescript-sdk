import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileModeSchema, type FileMode } from "./file-mode.js";
import { sourceFileSpecifierSchema, type SourceFileSpecifier } from "./source-file-specifier.js";

export type PutFileEntry = {
  /** The full path to the file in the repository, including the name of the file. */
  filePath: string;
  /**
   * The extrapolated file mode permissions for the file. Valid values include EXECUTABLE and
   * NORMAL.
   */
  fileMode?: FileMode;
  /** The content of the file, if a source file is not specified. */
  fileContent?: string;
  sourceFile?: SourceFileSpecifier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putFileEntrySchema: Schema<PutFileEntry> = s.object<PutFileEntry>(
  {
    filePath: s.string(),
    fileMode: s.optional(s.lazy(() => fileModeSchema)),
    fileContent: s.optional(s.string()),
    sourceFile: s.optional(s.lazy(() => sourceFileSpecifierSchema)),
  },
  { additionalProperties: s.json() },
);
