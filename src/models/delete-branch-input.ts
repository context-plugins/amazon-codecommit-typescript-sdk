import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteBranchInput = {
  /** The name of the repository that contains the branch to be deleted. */
  repositoryName: string;
  /** The name of the branch to delete. */
  branchName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBranchInputSchema: Schema<DeleteBranchInput> = s.object<DeleteBranchInput>(
  {
    repositoryName: s.string(),
    branchName: s.string(),
  },
  { additionalProperties: s.json() },
);
