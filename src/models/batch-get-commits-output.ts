import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchGetCommitsErrorSchema, type BatchGetCommitsError } from "./batch-get-commits-error.js";
import { commitSchema, type Commit } from "./commit.js";

export type BatchGetCommitsOutput = {
  /**
   * An array of commit data type objects, each of which contains information about a specified
   * commit.
   */
  commits?: Commit[];
  /**
   * Returns any commit IDs for which information could not be found. For example, if one of the
   * commit IDs was a shortened SHA ID or that commit was not found in the specified repository, the
   * ID returns an error object with more information.
   */
  errors?: BatchGetCommitsError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetCommitsOutputSchema: Schema<BatchGetCommitsOutput> = s.object<BatchGetCommitsOutput>(
  {
    commits: s.optional(s.array(s.lazy(() => commitSchema))),
    errors: s.optional(s.array(s.lazy(() => batchGetCommitsErrorSchema))),
  },
  { additionalProperties: s.json() },
);
