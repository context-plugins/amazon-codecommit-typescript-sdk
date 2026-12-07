import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Folder = {
  /** The full SHA-1 pointer of the tree information for the commit that contains the folder. */
  treeId?: string;
  /** The fully qualified path of the folder in the repository. */
  absolutePath?: string;
  /** The relative path of the specified folder from the folder where the query originated. */
  relativePath?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const folderSchema: Schema<Folder> = s.object<Folder>(
  {
    treeId: s.optional(s.string()),
    absolutePath: s.optional(s.string()),
    relativePath: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
