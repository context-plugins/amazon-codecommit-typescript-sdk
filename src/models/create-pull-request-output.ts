import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pullRequestSchema, type PullRequest } from "./pull-request.js";

export type CreatePullRequestOutput = {
  pullRequest: PullRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPullRequestOutputSchema: Schema<CreatePullRequestOutput> =
  s.object<CreatePullRequestOutput>(
    {
      pullRequest: pullRequestSchema,
    },
    { additionalProperties: s.json() },
  );
