import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pullRequestSchema, type PullRequest } from "./pull-request.js";

export type MergePullRequestBySquashOutput = {
  pullRequest?: PullRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mergePullRequestBySquashOutputSchema: Schema<MergePullRequestBySquashOutput> =
  s.object<MergePullRequestBySquashOutput>(
    {
      pullRequest: s.optional(s.lazy(() => pullRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
