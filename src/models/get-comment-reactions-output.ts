import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reactionForCommentSchema, type ReactionForComment } from "./reaction-for-comment.js";

export type GetCommentReactionsOutput = {
  /** An array of reactions to the specified comment. */
  reactionsForComment: ReactionForComment[];
  /** An enumeration token that can be used in a request to return the next batch of the results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCommentReactionsOutputSchema: Schema<GetCommentReactionsOutput> =
  s.object<GetCommentReactionsOutput>(
    {
      reactionsForComment: s.array(s.lazy(() => reactionForCommentSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
