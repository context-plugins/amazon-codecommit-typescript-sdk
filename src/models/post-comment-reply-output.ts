import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commentSchema, type Comment } from "./comment.js";

export type PostCommentReplyOutput = {
  comment?: Comment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postCommentReplyOutputSchema: Schema<PostCommentReplyOutput> = s.object<PostCommentReplyOutput>(
  {
    comment: s.optional(s.lazy(() => commentSchema)),
  },
  { additionalProperties: s.json() },
);
