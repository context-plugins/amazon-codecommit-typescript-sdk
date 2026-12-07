import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conflictMetadataSchema, type ConflictMetadata } from "./conflict-metadata.js";

export type GetMergeConflictsOutput = {
  /** A Boolean value that indicates whether the code is mergeable by the specified merge option. */
  mergeable: boolean;
  /** The commit ID of the destination commit specifier that was used in the merge evaluation. */
  destinationCommitId: string;
  /** The commit ID of the source commit specifier that was used in the merge evaluation. */
  sourceCommitId: string;
  /** The commit ID of the merge base. */
  baseCommitId?: string;
  /**
   * A list of metadata for any conflicting files. If the specified merge strategy is
   * FAST_FORWARD_MERGE, this list is always empty.
   */
  conflictMetadataList: ConflictMetadata[];
  /** An enumeration token that can be used in a request to return the next batch of the results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMergeConflictsOutputSchema: Schema<GetMergeConflictsOutput> =
  s.object<GetMergeConflictsOutput>(
    {
      mergeable: s.boolean(),
      destinationCommitId: s.string(),
      sourceCommitId: s.string(),
      baseCommitId: s.optional(s.string()),
      conflictMetadataList: s.array(s.lazy(() => conflictMetadataSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
