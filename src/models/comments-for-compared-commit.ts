import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commentSchema, type Comment } from "./comment.js";
import { locationSchema, type Location } from "./location.js";

export type CommentsForComparedCommit = {
  /** The name of the repository that contains the compared commits. */
  repositoryName?: string;
  /** The full commit ID of the commit used to establish the before of the comparison. */
  beforeCommitId?: string;
  /** The full commit ID of the commit used to establish the after of the comparison. */
  afterCommitId?: string;
  /** The full blob ID of the commit used to establish the before of the comparison. */
  beforeBlobId?: string;
  /** The full blob ID of the commit used to establish the after of the comparison. */
  afterBlobId?: string;
  location?: Location;
  /**
   * An array of comment objects. Each comment object contains information about a comment on the
   * comparison between commits.
   */
  comments?: Comment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commentsForComparedCommitSchema: Schema<CommentsForComparedCommit> =
  s.object<CommentsForComparedCommit>(
    {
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
