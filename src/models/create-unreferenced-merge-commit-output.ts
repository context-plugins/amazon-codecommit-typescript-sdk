import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateUnreferencedMergeCommitOutput = {
  /** The full commit ID of the commit that contains your merge results. */
  commitId?: string;
  /**
   * The full SHA-1 pointer of the tree information for the commit that contains the merge results.
   */
  treeId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createUnreferencedMergeCommitOutputSchema: Schema<CreateUnreferencedMergeCommitOutput> =
  s.object<CreateUnreferencedMergeCommitOutput>(
    {
      commitId: s.optional(s.string()),
      treeId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
