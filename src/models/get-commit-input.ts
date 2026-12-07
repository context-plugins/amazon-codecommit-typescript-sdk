import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCommitInput = {
  /** The name of the repository to which the commit was made. */
  repositoryName: string;
  /** The commit ID. Commit IDs are the full SHA ID of the commit. */
  commitId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCommitInputSchema: Schema<GetCommitInput> = s.object<GetCommitInput>(
  {
    repositoryName: s.string(),
    commitId: s.string(),
  },
  { additionalProperties: s.json() },
);
