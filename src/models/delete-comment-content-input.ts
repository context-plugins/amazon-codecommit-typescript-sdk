import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteCommentContentInput = {
  /**
   * The unique, system-generated ID of the comment. To get this ID, use
   * GetCommentsForComparedCommit or GetCommentsForPullRequest.
   */
  commentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCommentContentInputSchema: Schema<DeleteCommentContentInput> =
  s.object<DeleteCommentContentInput>(
    {
      commentId: s.string(),
    },
    { additionalProperties: s.json() },
  );
