import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetRepositoriesInput = {
  /**
   * The names of the repositories to get information about. The length constraint limit is for each
   * string in the array. The array itself can be empty.
   */
  repositoryNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetRepositoriesInputSchema: Schema<BatchGetRepositoriesInput> =
  s.object<BatchGetRepositoriesInput>(
    {
      repositoryNames: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
