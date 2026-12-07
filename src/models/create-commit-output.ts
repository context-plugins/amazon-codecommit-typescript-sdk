import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileMetadataSchema, type FileMetadata } from "./file-metadata.js";

export type CreateCommitOutput = {
  /** The full commit ID of the commit that contains your committed file changes. */
  commitId?: string;
  /**
   * The full SHA-1 pointer of the tree information for the commit that contains the commited file
   * changes.
   */
  treeId?: string;
  /** The files added as part of the committed file changes. */
  filesAdded?: FileMetadata[];
  /** The files updated as part of the commited file changes. */
  filesUpdated?: FileMetadata[];
  /** The files deleted as part of the committed file changes. */
  filesDeleted?: FileMetadata[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCommitOutputSchema: Schema<CreateCommitOutput> = s.object<CreateCommitOutput>(
  {
    commitId: s.optional(s.string()),
    treeId: s.optional(s.string()),
    filesAdded: s.optional(s.array(s.lazy(() => fileMetadataSchema))),
    filesUpdated: s.optional(s.array(s.lazy(() => fileMetadataSchema))),
    filesDeleted: s.optional(s.array(s.lazy(() => fileMetadataSchema))),
  },
  { additionalProperties: s.json() },
);
