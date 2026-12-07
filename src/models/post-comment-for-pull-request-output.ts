import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commentSchema, type Comment } from "./comment.js";
import { locationSchema, type Location } from "./location.js";

export type PostCommentForPullRequestOutput = {
  /** The name of the repository where you posted a comment on a pull request. */
  repositoryName?: string;
  /** The system-generated ID of the pull request. */
  pullRequestId?: string;
  /**
   * The full commit ID of the commit in the source branch used to create the pull request, or in
   * the case of an updated pull request, the full commit ID of the commit used to update the pull
   * request.
   */
  beforeCommitId?: string;
  /**
   * The full commit ID of the commit in the destination branch where the pull request is merged.
   */
  afterCommitId?: string;
  /** In the directionality of the pull request, the blob ID of the before blob. */
  beforeBlobId?: string;
  /** In the directionality of the pull request, the blob ID of the after blob. */
  afterBlobId?: string;
  location?: Location;
  comment?: Comment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postCommentForPullRequestOutputSchema: Schema<PostCommentForPullRequestOutput> =
  s.object<PostCommentForPullRequestOutput>(
    {
      repositoryName: s.optional(s.string()),
      pullRequestId: s.optional(s.string()),
      beforeCommitId: s.optional(s.string()),
      afterCommitId: s.optional(s.string()),
      beforeBlobId: s.optional(s.string()),
      afterBlobId: s.optional(s.string()),
      location: s.optional(s.lazy(() => locationSchema)),
      comment: s.optional(s.lazy(() => commentSchema)),
    },
    { additionalProperties: s.json() },
  );
