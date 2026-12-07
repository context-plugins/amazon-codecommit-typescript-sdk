import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCommentReactionsInput = {
  /** The ID of the comment for which you want to get reactions information. */
  commentId: string;
  /**
   * Optional. The Amazon Resource Name (ARN) of the user or identity for which you want to get
   * reaction information.
   */
  reactionUserArn?: string;
  /**
   * An enumeration token that, when provided in a request, returns the next batch of the results.
   */
  nextToken?: string;
  /**
   * A non-zero, non-negative integer used to limit the number of returned results. The default is
   * the same as the allowed maximum, 1,000.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCommentReactionsInputSchema: Schema<GetCommentReactionsInput> =
  s.object<GetCommentReactionsInput>(
    {
      commentId: s.string(),
      reactionUserArn: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
