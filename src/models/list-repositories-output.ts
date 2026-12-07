import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { repositoryNameIdPairSchema, type RepositoryNameIdPair } from "./repository-name-id-pair.js";

export type ListRepositoriesOutput = {
  /** Lists the repositories called by the list repositories operation. */
  repositories?: RepositoryNameIdPair[];
  /**
   * An enumeration token that allows the operation to batch the results of the operation. Batch
   * sizes are 1,000 for list repository operations. When the client sends the token back to
   * CodeCommit, another page of 1,000 records is retrieved.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRepositoriesOutputSchema: Schema<ListRepositoriesOutput> = s.object<ListRepositoriesOutput>(
  {
    repositories: s.optional(s.array(s.lazy(() => repositoryNameIdPairSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
