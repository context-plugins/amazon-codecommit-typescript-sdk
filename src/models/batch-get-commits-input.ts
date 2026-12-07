import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetCommitsInput = {
  /**
   * The full commit IDs of the commits to get information about. You must supply the full SHA IDs
   * of each commit. You cannot use shortened SHA IDs.
   */
  commitIds: string[];
  /** The name of the repository that contains the commits. */
  repositoryName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetCommitsInputSchema: Schema<BatchGetCommitsInput> = s.object<BatchGetCommitsInput>(
  {
    commitIds: s.array(s.string()),
    repositoryName: s.string(),
  },
  { additionalProperties: s.json() },
);
