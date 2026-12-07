import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reactionValueFormatsSchema, type ReactionValueFormats } from "./reaction-value-formats.js";

export type ReactionForComment = {
  reaction?: ReactionValueFormats;
  /** The Amazon Resource Names (ARNs) of users who have provided reactions to the comment. */
  reactionUsers?: string[];
  /**
   * A numerical count of users who reacted with the specified emoji whose identities have been
   * subsequently deleted from IAM. While these IAM users or roles no longer exist, the reactions
   * might still appear in total reaction counts.
   */
  reactionsFromDeletedUsersCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reactionForCommentSchema: Schema<ReactionForComment> = s.object<ReactionForComment>(
  {
    reaction: s.optional(s.lazy(() => reactionValueFormatsSchema)),
    reactionUsers: s.optional(s.array(s.string())),
    reactionsFromDeletedUsersCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
