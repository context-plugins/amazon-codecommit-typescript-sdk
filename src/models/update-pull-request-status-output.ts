import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pullRequestSchema, type PullRequest } from "./pull-request.js";

export type UpdatePullRequestStatusOutput = {
  pullRequest: PullRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePullRequestStatusOutputSchema: Schema<UpdatePullRequestStatusOutput> =
  s.object<UpdatePullRequestStatusOutput>(
    {
      pullRequest: pullRequestSchema,
    },
    { additionalProperties: s.json() },
  );
