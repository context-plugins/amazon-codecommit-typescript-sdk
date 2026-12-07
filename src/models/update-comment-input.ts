import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateCommentInput = {
  /**
   * The system-generated ID of the comment you want to update. To get this ID, use
   * GetCommentsForComparedCommit or GetCommentsForPullRequest.
   */
  commentId: string;
  /** The updated content to replace the existing content of the comment. */
  content: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCommentInputSchema: Schema<UpdateCommentInput> = s.object<UpdateCommentInput>(
  {
    commentId: s.string(),
    content: s.string(),
  },
  { additionalProperties: s.json() },
);
