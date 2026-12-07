import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BlobMetadata = {
  /** The full ID of the blob. */
  blobId?: string;
  /** The path to the blob and associated file name, if any. */
  path?: string;
  /**
   * The file mode permissions of the blob. File mode permission codes include: 100644 indicates
   * read/write 100755 indicates read/write/execute 160000 indicates a submodule 120000 indicates a
   * symlink
   */
  mode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blobMetadataSchema: Schema<BlobMetadata> = s.object<BlobMetadata>(
  {
    blobId: s.optional(s.string()),
    path: s.optional(s.string()),
    mode: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
