import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetRepositoriesErrorSchema,
  type BatchGetRepositoriesError,
} from "./batch-get-repositories-error.js";
import { repositoryMetadataSchema, type RepositoryMetadata } from "./repository-metadata.js";

export type BatchGetRepositoriesOutput = {
  /** A list of repositories returned by the batch get repositories operation. */
  repositories?: RepositoryMetadata[];
  /** Returns a list of repository names for which information could not be found. */
  repositoriesNotFound?: string[];
  /**
   * Returns information about any errors returned when attempting to retrieve information about the
   * repositories.
   */
  errors?: BatchGetRepositoriesError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetRepositoriesOutputSchema: Schema<BatchGetRepositoriesOutput> =
  s.object<BatchGetRepositoriesOutput>(
    {
      repositories: s.optional(s.array(s.lazy(() => repositoryMetadataSchema))),
      repositoriesNotFound: s.optional(s.array(s.string())),
      errors: s.optional(s.array(s.lazy(() => batchGetRepositoriesErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
