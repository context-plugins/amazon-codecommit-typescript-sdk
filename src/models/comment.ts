import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Comment = {
  /** The system-generated comment ID. */
  commentId?: string;
  /** The content of the comment. */
  content?: string;
  /** The ID of the comment for which this comment is a reply, if any. */
  inReplyTo?: string;
  /** The date and time the comment was created, in timestamp format. */
  creationDate?: Date;
  /** The date and time the comment was most recently modified, in timestamp format. */
  lastModifiedDate?: Date;
  /** The Amazon Resource Name (ARN) of the person who posted the comment. */
  authorArn?: string;
  /** A Boolean value indicating whether the comment has been deleted. */
  deleted?: boolean;
  /**
   * A unique, client-generated idempotency token that, when provided in a request, ensures the
   * request cannot be repeated with a changed parameter. If a request is received with the same
   * parameters and a token is included, the request returns information about the initial request
   * that used that token.
   */
  clientRequestToken?: string;
  /**
   * The emoji reactions to a comment, if any, submitted by the user whose credentials are
   * associated with the call to the API.
   */
  callerReactions?: string[];
  /**
   * A string to integer map that represents the number of individual users who have responded to a
   * comment with the specified reactions.
   */
  reactionCounts?: Record<string, number>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commentSchema: Schema<Comment> = s.object<Comment>(
  {
    commentId: s.optional(s.string()),
    content: s.optional(s.string()),
    inReplyTo: s.optional(s.string()),
    creationDate: s.optional(s.dateTime()),
    lastModifiedDate: s.optional(s.dateTime()),
    authorArn: s.optional(s.string()),
    deleted: s.optional(s.boolean()),
    clientRequestToken: s.optional(s.string()),
    callerReactions: s.optional(s.array(s.string())),
    reactionCounts: s.optional(s.record(s.string(), s.int())),
  },
  { additionalProperties: s.json() },
);
