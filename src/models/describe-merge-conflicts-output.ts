import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conflictMetadataSchema, type ConflictMetadata } from "./conflict-metadata.js";
import { mergeHunkSchema, type MergeHunk } from "./merge-hunk.js";

export type DescribeMergeConflictsOutput = {
  conflictMetadata: ConflictMetadata;
  /** A list of merge hunks of the differences between the files or lines. */
  mergeHunks: MergeHunk[];
  /** An enumeration token that can be used in a request to return the next batch of the results. */
  nextToken?: string;
  /** The commit ID of the destination commit specifier that was used in the merge evaluation. */
  destinationCommitId: string;
  /** The commit ID of the source commit specifier that was used in the merge evaluation. */
  sourceCommitId: string;
  /** The commit ID of the merge base. */
  baseCommitId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMergeConflictsOutputSchema: Schema<DescribeMergeConflictsOutput> =
  s.object<DescribeMergeConflictsOutput>(
    {
      conflictMetadata: conflictMetadataSchema,
      mergeHunks: s.array(s.lazy(() => mergeHunkSchema)),
      nextToken: s.optional(s.string()),
      destinationCommitId: s.string(),
      sourceCommitId: s.string(),
      baseCommitId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
