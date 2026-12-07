import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commentSchema, type Comment } from "./comment.js";
import { locationSchema, type Location } from "./location.js";

export type PostCommentForComparedCommitOutput = {
  /** The name of the repository where you posted a comment on the comparison between commits. */
  repositoryName?: string;
  /** In the directionality you established, the full commit ID of the before commit. */
  beforeCommitId?: string;
  /** In the directionality you established, the full commit ID of the after commit. */
  afterCommitId?: string;
  /** In the directionality you established, the blob ID of the before blob. */
  beforeBlobId?: string;
  /** In the directionality you established, the blob ID of the after blob. */
  afterBlobId?: string;
  location?: Location;
  comment?: Comment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postCommentForComparedCommitOutputSchema: Schema<PostCommentForComparedCommitOutput> =
  s.object<PostCommentForComparedCommitOutput>(
    {
      repositoryName: s.optional(s.string()),
      beforeCommitId: s.optional(s.string()),
      afterCommitId: s.optional(s.string()),
      beforeBlobId: s.optional(s.string()),
      afterBlobId: s.optional(s.string()),
      location: s.optional(s.lazy(() => locationSchema)),
      comment: s.optional(s.lazy(() => commentSchema)),
    },
    { additionalProperties: s.json() },
  );
