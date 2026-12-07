import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPostCommentForComparedCommit = {
  CodeCommit20150413PostCommentForComparedCommit: "CodeCommit_20150413.PostCommentForComparedCommit",
} as const;
export type XAmzTargetPostCommentForComparedCommit =
  | (typeof XAmzTargetPostCommentForComparedCommit)[keyof typeof XAmzTargetPostCommentForComparedCommit]
  | (string & {});

export const xAmzTargetPostCommentForComparedCommitSchema: EnumSchema<XAmzTargetPostCommentForComparedCommit> =
  s.enumOf<XAmzTargetPostCommentForComparedCommit>(XAmzTargetPostCommentForComparedCommit);
