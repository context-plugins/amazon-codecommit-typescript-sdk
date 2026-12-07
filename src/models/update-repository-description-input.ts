import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateRepositoryDescriptionInput = {
  /** The name of the repository to set or change the comment or description for. */
  repositoryName: string;
  /**
   * The new comment or description for the specified repository. Repository descriptions are
   * limited to 1,000 characters.
   */
  repositoryDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRepositoryDescriptionInputSchema: Schema<UpdateRepositoryDescriptionInput> =
  s.object<UpdateRepositoryDescriptionInput>(
    {
      repositoryName: s.string(),
      repositoryDescription: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
