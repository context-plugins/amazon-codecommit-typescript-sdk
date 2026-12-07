import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteFileOutput = {
  /** The full commit ID of the commit that contains the change that deletes the file. */
  commitId: string;
  /** The blob ID removed from the tree as part of deleting the file. */
  blobId: string;
  /**
   * The full SHA-1 pointer of the tree information for the commit that contains the delete file
   * change.
   */
  treeId: string;
  /**
   * The fully qualified path to the file to be deleted, including the full name and extension of
   * that file.
   */
  filePath: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFileOutputSchema: Schema<DeleteFileOutput> = s.object<DeleteFileOutput>(
  {
    commitId: s.string(),
    blobId: s.string(),
    treeId: s.string(),
    filePath: s.string(),
  },
  { additionalProperties: s.json() },
);
