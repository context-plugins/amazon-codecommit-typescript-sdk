import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MergeBranchesByFastForwardOutput = {
  /** The commit ID of the merge in the destination or target branch. */
  commitId?: string;
  /** The tree ID of the merge in the destination or target branch. */
  treeId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mergeBranchesByFastForwardOutputSchema: Schema<MergeBranchesByFastForwardOutput> =
  s.object<MergeBranchesByFastForwardOutput>(
    {
      commitId: s.optional(s.string()),
      treeId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
