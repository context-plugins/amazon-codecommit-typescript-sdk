import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileModesSchema, type FileModes } from "./file-modes.js";
import { fileSizesSchema, type FileSizes } from "./file-sizes.js";
import { isBinaryFileSchema, type IsBinaryFile } from "./is-binary-file.js";
import { mergeOperationsSchema, type MergeOperations } from "./merge-operations.js";
import { objectTypesSchema, type ObjectTypes } from "./object-types.js";

export type ConflictMetadata = {
  /** The path of the file that contains conflicts. */
  filePath?: string;
  fileSizes?: FileSizes;
  fileModes?: FileModes;
  objectTypes?: ObjectTypes;
  /** The number of conflicts, including both hunk conflicts and metadata conflicts. */
  numberOfConflicts?: number;
  isBinaryFile?: IsBinaryFile;
  /** A boolean value indicating whether there are conflicts in the content of a file. */
  contentConflict?: boolean;
  /** A boolean value indicating whether there are conflicts in the file mode of a file. */
  fileModeConflict?: boolean;
  /**
   * A boolean value (true or false) indicating whether there are conflicts between the branches in
   * the object type of a file, folder, or submodule.
   */
  objectTypeConflict?: boolean;
  mergeOperations?: MergeOperations;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conflictMetadataSchema: Schema<ConflictMetadata> = s.object<ConflictMetadata>(
  {
    filePath: s.optional(s.string()),
    fileSizes: s.optional(s.lazy(() => fileSizesSchema)),
    fileModes: s.optional(s.lazy(() => fileModesSchema)),
    objectTypes: s.optional(s.lazy(() => objectTypesSchema)),
    numberOfConflicts: s.optional(s.int()),
    isBinaryFile: s.optional(s.lazy(() => isBinaryFileSchema)),
    contentConflict: s.optional(s.boolean()),
    fileModeConflict: s.optional(s.boolean()),
    objectTypeConflict: s.optional(s.boolean()),
    mergeOperations: s.optional(s.lazy(() => mergeOperationsSchema)),
  },
  { additionalProperties: s.json() },
);
