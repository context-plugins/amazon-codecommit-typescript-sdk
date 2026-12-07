import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetMergeCommitOutput = {
  /** The commit ID of the source commit specifier that was used in the merge evaluation. */
  sourceCommitId?: string;
  /** The commit ID of the destination commit specifier that was used in the merge evaluation. */
  destinationCommitId?: string;
  /** The commit ID of the merge base. */
  baseCommitId?: string;
  /**
   * The commit ID for the merge commit created when the source branch was merged into the
   * destination branch. If the fast-forward merge strategy was used, there is no merge commit.
   */
  mergedCommitId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMergeCommitOutputSchema: Schema<GetMergeCommitOutput> = s.object<GetMergeCommitOutput>(
  {
    sourceCommitId: s.optional(s.string()),
    destinationCommitId: s.optional(s.string()),
    baseCommitId: s.optional(s.string()),
    mergedCommitId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
