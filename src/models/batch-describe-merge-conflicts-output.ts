import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchDescribeMergeConflictsErrorSchema,
  type BatchDescribeMergeConflictsError,
} from "./batch-describe-merge-conflicts-error.js";
import { conflictSchema, type Conflict } from "./conflict.js";

export type BatchDescribeMergeConflictsOutput = {
  /**
   * A list of conflicts for each file, including the conflict metadata and the hunks of the
   * differences between the files.
   */
  conflicts: Conflict[];
  /** An enumeration token that can be used in a request to return the next batch of the results. */
  nextToken?: string;
  /** A list of any errors returned while describing the merge conflicts for each file. */
  errors?: BatchDescribeMergeConflictsError[];
  /** The commit ID of the destination commit specifier that was used in the merge evaluation. */
  destinationCommitId: string;
  /** The commit ID of the source commit specifier that was used in the merge evaluation. */
  sourceCommitId: string;
  /** The commit ID of the merge base. */
  baseCommitId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDescribeMergeConflictsOutputSchema: Schema<BatchDescribeMergeConflictsOutput> =
  s.object<BatchDescribeMergeConflictsOutput>(
    {
      conflicts: s.array(s.lazy(() => conflictSchema)),
      nextToken: s.optional(s.string()),
      errors: s.optional(s.array(s.lazy(() => batchDescribeMergeConflictsErrorSchema))),
      destinationCommitId: s.string(),
      sourceCommitId: s.string(),
      baseCommitId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
