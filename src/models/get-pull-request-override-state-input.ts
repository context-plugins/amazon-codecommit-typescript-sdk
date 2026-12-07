import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPullRequestOverrideStateInput = {
  /**
   * The ID of the pull request for which you want to get information about whether approval rules
   * have been set aside (overridden).
   */
  pullRequestId: string;
  /**
   * The system-generated ID of the revision for the pull request. To retrieve the most recent
   * revision ID, use GetPullRequest.
   */
  revisionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPullRequestOverrideStateInputSchema: Schema<GetPullRequestOverrideStateInput> =
  s.object<GetPullRequestOverrideStateInput>(
    {
      pullRequestId: s.string(),
      revisionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
