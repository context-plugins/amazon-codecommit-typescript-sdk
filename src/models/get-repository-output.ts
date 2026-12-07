import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { repositoryMetadataSchema, type RepositoryMetadata } from "./repository-metadata.js";

export type GetRepositoryOutput = {
  repositoryMetadata?: RepositoryMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRepositoryOutputSchema: Schema<GetRepositoryOutput> = s.object<GetRepositoryOutput>(
  {
    repositoryMetadata: s.optional(s.lazy(() => repositoryMetadataSchema)),
  },
  { additionalProperties: s.json() },
);
