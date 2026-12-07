import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPullRequestInput = {
  /** The system-generated ID of the pull request. To get this ID, use ListPullRequests. */
  pullRequestId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPullRequestInputSchema: Schema<GetPullRequestInput> = s.object<GetPullRequestInput>(
  {
    pullRequestId: s.string(),
  },
  { additionalProperties: s.json() },
);
