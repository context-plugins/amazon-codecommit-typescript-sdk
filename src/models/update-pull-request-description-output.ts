import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pullRequestSchema, type PullRequest } from "./pull-request.js";

export type UpdatePullRequestDescriptionOutput = {
  pullRequest: PullRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePullRequestDescriptionOutputSchema: Schema<UpdatePullRequestDescriptionOutput> =
  s.object<UpdatePullRequestDescriptionOutput>(
    {
      pullRequest: pullRequestSchema,
    },
    { additionalProperties: s.json() },
  );
