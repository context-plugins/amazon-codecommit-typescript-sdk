import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateComment = {
  CodeCommit20150413UpdateComment: "CodeCommit_20150413.UpdateComment",
} as const;
export type XAmzTargetUpdateComment =
  | (typeof XAmzTargetUpdateComment)[keyof typeof XAmzTargetUpdateComment]
  | (string & {});

export const xAmzTargetUpdateCommentSchema: EnumSchema<XAmzTargetUpdateComment> =
  s.enumOf<XAmzTargetUpdateComment>(XAmzTargetUpdateComment);
