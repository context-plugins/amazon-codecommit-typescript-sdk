import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RepositoryNameIdPair = {
  /** The name associated with the repository. */
  repositoryName?: string;
  /** The ID associated with the repository. */
  repositoryId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const repositoryNameIdPairSchema: Schema<RepositoryNameIdPair> = s.object<RepositoryNameIdPair>(
  {
    repositoryName: s.optional(s.string()),
    repositoryId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
