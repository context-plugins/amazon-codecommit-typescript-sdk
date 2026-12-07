import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commentSchema, type Comment } from "./comment.js";

export type GetCommentOutput = {
  comment?: Comment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCommentOutputSchema: Schema<GetCommentOutput> = s.object<GetCommentOutput>(
  {
    comment: s.optional(s.lazy(() => commentSchema)),
  },
  { additionalProperties: s.json() },
);
