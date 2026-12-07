import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutFileOutput = {
  /** The full SHA ID of the commit that contains this file change. */
  commitId: string;
  /** The ID of the blob, which is its SHA-1 pointer. */
  blobId: string;
  /**
   * The full SHA-1 pointer of the tree information for the commit that contains this file change.
   */
  treeId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putFileOutputSchema: Schema<PutFileOutput> = s.object<PutFileOutput>(
  {
    commitId: s.string(),
    blobId: s.string(),
    treeId: s.string(),
  },
  { additionalProperties: s.json() },
);
