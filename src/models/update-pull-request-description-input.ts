import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdatePullRequestDescriptionInput = {
  /** The system-generated ID of the pull request. To get this ID, use ListPullRequests. */
  pullRequestId: string;
  /**
   * The updated content of the description for the pull request. This content replaces the existing
   * description.
   */
  description: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePullRequestDescriptionInputSchema: Schema<UpdatePullRequestDescriptionInput> =
  s.object<UpdatePullRequestDescriptionInput>(
    {
      pullRequestId: s.string(),
      description: s.string(),
    },
    { additionalProperties: s.json() },
  );
