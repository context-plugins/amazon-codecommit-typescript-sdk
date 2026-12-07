import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetBlobInput = {
  /** The name of the repository that contains the blob. */
  repositoryName: string;
  /** The ID of the blob, which is its SHA-1 pointer. */
  blobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBlobInputSchema: Schema<GetBlobInput> = s.object<GetBlobInput>(
  {
    repositoryName: s.string(),
    blobId: s.string(),
  },
  { additionalProperties: s.json() },
);
