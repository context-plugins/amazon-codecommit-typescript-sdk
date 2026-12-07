import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateBranchInput = {
  /** The name of the repository in which you want to create the new branch. */
  repositoryName: string;
  /** The name of the new branch to create. */
  branchName: string;
  /** The ID of the commit to point the new branch to. */
  commitId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBranchInputSchema: Schema<CreateBranchInput> = s.object<CreateBranchInput>(
  {
    repositoryName: s.string(),
    branchName: s.string(),
    commitId: s.string(),
  },
  { additionalProperties: s.json() },
);
