import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MergeBranchesByThreeWayOutput = {
  /** The commit ID of the merge in the destination or target branch. */
  commitId?: string;
  /** The tree ID of the merge in the destination or target branch. */
  treeId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mergeBranchesByThreeWayOutputSchema: Schema<MergeBranchesByThreeWayOutput> =
  s.object<MergeBranchesByThreeWayOutput>(
    {
      commitId: s.optional(s.string()),
      treeId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
