import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRepositoryInput = {
  /** The name of the repository to get information about. */
  repositoryName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRepositoryInputSchema: Schema<GetRepositoryInput> = s.object<GetRepositoryInput>(
  {
    repositoryName: s.string(),
  },
  { additionalProperties: s.json() },
);
