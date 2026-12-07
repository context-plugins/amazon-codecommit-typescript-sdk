import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BranchInfo = {
  /** The name of the branch. */
  branchName?: string;
  /** The ID of the last commit made to the branch. */
  commitId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const branchInfoSchema: Schema<BranchInfo> = s.object<BranchInfo>(
  {
    branchName: s.optional(s.string()),
    commitId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
