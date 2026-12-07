import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PullRequestSourceReferenceUpdatedEventMetadata = {
  /** The name of the repository where the pull request was updated. */
  repositoryName?: string;
  /**
   * The full commit ID of the commit in the destination branch that was the tip of the branch at
   * the time the pull request was updated.
   */
  beforeCommitId?: string;
  /**
   * The full commit ID of the commit in the source branch that was the tip of the branch at the
   * time the pull request was updated.
   */
  afterCommitId?: string;
  /**
   * The commit ID of the most recent commit that the source branch and the destination branch have
   * in common.
   */
  mergeBase?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pullRequestSourceReferenceUpdatedEventMetadataSchema: Schema<PullRequestSourceReferenceUpdatedEventMetadata> =
  s.object<PullRequestSourceReferenceUpdatedEventMetadata>(
    {
      repositoryName: s.optional(s.string()),
      beforeCommitId: s.optional(s.string()),
      afterCommitId: s.optional(s.string()),
      mergeBase: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
