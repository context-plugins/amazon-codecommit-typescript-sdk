import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PullRequestCreatedEventMetadata = {
  /** The name of the repository where the pull request was created. */
  repositoryName?: string;
  /** The commit ID on the source branch used when the pull request was created. */
  sourceCommitId?: string;
  /**
   * The commit ID of the tip of the branch specified as the destination branch when the pull
   * request was created.
   */
  destinationCommitId?: string;
  /**
   * The commit ID of the most recent commit that the source branch and the destination branch have
   * in common.
   */
  mergeBase?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pullRequestCreatedEventMetadataSchema: Schema<PullRequestCreatedEventMetadata> =
  s.object<PullRequestCreatedEventMetadata>(
    {
      repositoryName: s.optional(s.string()),
      sourceCommitId: s.optional(s.string()),
      destinationCommitId: s.optional(s.string()),
      mergeBase: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
