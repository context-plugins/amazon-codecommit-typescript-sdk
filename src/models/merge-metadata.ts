import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mergeOptionMergeMetadataSchema,
  type MergeOptionMergeMetadata,
} from "./merge-option-merge-metadata.js";

export type MergeMetadata = {
  /** A Boolean value indicating whether the merge has been made. */
  isMerged?: boolean;
  /** The Amazon Resource Name (ARN) of the user who merged the branches. */
  mergedBy?: string;
  /** The commit ID for the merge commit, if any. */
  mergeCommitId?: string;
  /** The merge strategy used in the merge. */
  mergeOption?: MergeOptionMergeMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mergeMetadataSchema: Schema<MergeMetadata> = s.object<MergeMetadata>(
  {
    isMerged: s.optional(s.boolean()),
    mergedBy: s.optional(s.string()),
    mergeCommitId: s.optional(s.string()),
    mergeOption: s.optional(s.lazy(() => mergeOptionMergeMetadataSchema)),
  },
  { additionalProperties: s.json() },
);
