import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pullRequestSchema, type PullRequest } from "./pull-request.js";

export type GetPullRequestOutput = {
  pullRequest: PullRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPullRequestOutputSchema: Schema<GetPullRequestOutput> = s.object<GetPullRequestOutput>(
  {
    pullRequest: pullRequestSchema,
  },
  { additionalProperties: s.json() },
);
