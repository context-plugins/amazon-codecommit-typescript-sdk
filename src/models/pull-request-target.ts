import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mergeMetadataSchema, type MergeMetadata } from "./merge-metadata.js";

export type PullRequestTarget = {
  /** The name of the repository that contains the pull request source and destination branches. */
  repositoryName?: string;
  /**
   * The branch of the repository that contains the changes for the pull request. Also known as the
   * source branch.
   */
  sourceReference?: string;
  /**
   * The branch of the repository where the pull request changes are merged. Also known as the
   * destination branch.
   */
  destinationReference?: string;
  /**
   * The full commit ID that is the tip of the destination branch. This is the commit where the pull
   * request was or will be merged.
   */
  destinationCommit?: string;
  /**
   * The full commit ID of the tip of the source branch used to create the pull request. If the pull
   * request branch is updated by a push while the pull request is open, the commit ID changes to
   * reflect the new tip of the branch.
   */
  sourceCommit?: string;
  /**
   * The commit ID of the most recent commit that the source branch and the destination branch have
   * in common.
   */
  mergeBase?: string;
  mergeMetadata?: MergeMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pullRequestTargetSchema: Schema<PullRequestTarget> = s.object<PullRequestTarget>(
  {
    repositoryName: s.optional(s.string()),
    sourceReference: s.optional(s.string()),
    destinationReference: s.optional(s.string()),
    destinationCommit: s.optional(s.string()),
    sourceCommit: s.optional(s.string()),
    mergeBase: s.optional(s.string()),
    mergeMetadata: s.optional(s.lazy(() => mergeMetadataSchema)),
  },
  { additionalProperties: s.json() },
);
