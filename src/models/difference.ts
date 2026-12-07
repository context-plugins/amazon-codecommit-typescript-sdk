import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blobMetadataSchema, type BlobMetadata } from "./blob-metadata.js";
import { changeTypeSchema, type ChangeType } from "./change-type.js";

export type Difference = {
  beforeBlob?: BlobMetadata;
  afterBlob?: BlobMetadata;
  /**
   * Whether the change type of the difference is an addition (A), deletion (D), or modification
   * (M).
   */
  changeType?: ChangeType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const differenceSchema: Schema<Difference> = s.object<Difference>(
  {
    beforeBlob: s.optional(s.lazy(() => blobMetadataSchema)),
    afterBlob: s.optional(s.lazy(() => blobMetadataSchema)),
    changeType: s.optional(s.lazy(() => changeTypeSchema)),
  },
  { additionalProperties: s.json() },
);
