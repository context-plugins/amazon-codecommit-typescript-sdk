import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRepositoryOutput = {
  /** The ID of the repository that was deleted. */
  repositoryId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRepositoryOutputSchema: Schema<DeleteRepositoryOutput> = s.object<DeleteRepositoryOutput>(
  {
    repositoryId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
