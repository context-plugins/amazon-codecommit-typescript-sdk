import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdatePullRequestTitleInput = {
  /** The system-generated ID of the pull request. To get this ID, use ListPullRequests. */
  pullRequestId: string;
  /** The updated title of the pull request. This replaces the existing title. */
  title: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePullRequestTitleInputSchema: Schema<UpdatePullRequestTitleInput> =
  s.object<UpdatePullRequestTitleInput>(
    {
      pullRequestId: s.string(),
      title: s.string(),
    },
    { additionalProperties: s.json() },
  );
