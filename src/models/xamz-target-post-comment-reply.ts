import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPostCommentReply = {
  CodeCommit20150413PostCommentReply: "CodeCommit_20150413.PostCommentReply",
} as const;
export type XAmzTargetPostCommentReply =
  | (typeof XAmzTargetPostCommentReply)[keyof typeof XAmzTargetPostCommentReply]
  | (string & {});

export const xAmzTargetPostCommentReplySchema: EnumSchema<XAmzTargetPostCommentReply> =
  s.enumOf<XAmzTargetPostCommentReply>(XAmzTargetPostCommentReply);
