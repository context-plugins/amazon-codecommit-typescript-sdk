import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteCommentContent = {
  CodeCommit20150413DeleteCommentContent: "CodeCommit_20150413.DeleteCommentContent",
} as const;
export type XAmzTargetDeleteCommentContent =
  | (typeof XAmzTargetDeleteCommentContent)[keyof typeof XAmzTargetDeleteCommentContent]
  | (string & {});

export const xAmzTargetDeleteCommentContentSchema: EnumSchema<XAmzTargetDeleteCommentContent> =
  s.enumOf<XAmzTargetDeleteCommentContent>(XAmzTargetDeleteCommentContent);
