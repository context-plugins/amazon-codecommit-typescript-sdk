import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutCommentReactionInput = {
  /** The ID of the comment to which you want to add or update a reaction. */
  commentId: string;
  /**
   * The emoji reaction you want to add or update. To remove a reaction, provide a value of blank or
   * null. You can also provide the value of none. For information about emoji reaction values
   * supported in CodeCommit, see the CodeCommit User Guide.
   */
  reactionValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putCommentReactionInputSchema: Schema<PutCommentReactionInput> =
  s.object<PutCommentReactionInput>(
    {
      commentId: s.string(),
      reactionValue: s.string(),
    },
    { additionalProperties: s.json() },
  );
