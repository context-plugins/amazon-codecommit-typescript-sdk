import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutCommentReaction = {
  CodeCommit20150413PutCommentReaction: "CodeCommit_20150413.PutCommentReaction",
} as const;
export type XAmzTargetPutCommentReaction =
  | (typeof XAmzTargetPutCommentReaction)[keyof typeof XAmzTargetPutCommentReaction]
  | (string & {});

export const xAmzTargetPutCommentReactionSchema: EnumSchema<XAmzTargetPutCommentReaction> =
  s.enumOf<XAmzTargetPutCommentReaction>(XAmzTargetPutCommentReaction);
