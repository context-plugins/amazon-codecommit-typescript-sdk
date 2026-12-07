import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commentSchema, type Comment } from "./comment.js";
import { locationSchema, type Location } from "./location.js";

export type CommentsForPullRequest = {
  /** The system-generated ID of the pull request. */
  pullRequestId?: string;
  /** The name of the repository that contains the pull request. */
  repositoryName?: string;
  /**
   * The full commit ID of the commit that was the tip of the destination branch when the pull
   * request was created. This commit is superceded by the after commit in the source branch when
   * and if you merge the source branch into the destination branch.
   */
  beforeCommitId?: string;
  /**
   * The full commit ID of the commit that was the tip of the source branch at the time the comment
   * was made.
   */
  afterCommitId?: string;
  /** The full blob ID of the file on which you want to comment on the destination commit. */
  beforeBlobId?: string;
  /** The full blob ID of the file on which you want to comment on the source commit. */
  afterBlobId?: string;
  location?: Location;
  /**
   * An array of comment objects. Each comment object contains information about a comment on the
   * pull request.
   */
  comments?: Comment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commentsForPullRequestSchema: Schema<CommentsForPullRequest> = s.object<CommentsForPullRequest>(
  {
    pullRequestId: s.optional(s.string()),
    repositoryName: s.optional(s.string()),
    beforeCommitId: s.optional(s.string()),
    afterCommitId: s.optional(s.string()),
    beforeBlobId: s.optional(s.string()),
    afterBlobId: s.optional(s.string()),
    location: s.optional(s.lazy(() => locationSchema)),
    comments: s.optional(s.array(s.lazy(() => commentSchema))),
  },
  { additionalProperties: s.json() },
);
