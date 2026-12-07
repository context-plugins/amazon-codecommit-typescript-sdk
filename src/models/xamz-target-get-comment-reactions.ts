import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCommentReactions = {
  CodeCommit20150413GetCommentReactions: "CodeCommit_20150413.GetCommentReactions",
} as const;
export type XAmzTargetGetCommentReactions =
  | (typeof XAmzTargetGetCommentReactions)[keyof typeof XAmzTargetGetCommentReactions]
  | (string & {});

export const xAmzTargetGetCommentReactionsSchema: EnumSchema<XAmzTargetGetCommentReactions> =
  s.enumOf<XAmzTargetGetCommentReactions>(XAmzTargetGetCommentReactions);
