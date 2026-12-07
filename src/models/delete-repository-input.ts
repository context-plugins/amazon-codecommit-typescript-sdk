import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRepositoryInput = {
  /** The name of the repository to delete. */
  repositoryName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRepositoryInputSchema: Schema<DeleteRepositoryInput> = s.object<DeleteRepositoryInput>(
  {
    repositoryName: s.string(),
  },
  { additionalProperties: s.json() },
);
