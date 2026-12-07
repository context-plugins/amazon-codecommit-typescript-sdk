import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PostCommentReplyInput = {
  /**
   * The system-generated ID of the comment to which you want to reply. To get this ID, use
   * GetCommentsForComparedCommit or GetCommentsForPullRequest.
   */
  inReplyTo: string;
  /**
   * A unique, client-generated idempotency token that, when provided in a request, ensures the
   * request cannot be repeated with a changed parameter. If a request is received with the same
   * parameters and a token is included, the request returns information about the initial request
   * that used that token.
   */
  clientRequestToken?: string;
  /** The contents of your reply to a comment. */
  content: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postCommentReplyInputSchema: Schema<PostCommentReplyInput> = s.object<PostCommentReplyInput>(
  {
    inReplyTo: s.string(),
    clientRequestToken: s.optional(s.string()),
    content: s.string(),
  },
  { additionalProperties: s.json() },
);
