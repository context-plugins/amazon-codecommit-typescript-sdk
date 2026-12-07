import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCommentsForComparedCommit = {
  CodeCommit20150413GetCommentsForComparedCommit: "CodeCommit_20150413.GetCommentsForComparedCommit",
} as const;
export type XAmzTargetGetCommentsForComparedCommit =
  | (typeof XAmzTargetGetCommentsForComparedCommit)[keyof typeof XAmzTargetGetCommentsForComparedCommit]
  | (string & {});

export const xAmzTargetGetCommentsForComparedCommitSchema: EnumSchema<XAmzTargetGetCommentsForComparedCommit> =
  s.enumOf<XAmzTargetGetCommentsForComparedCommit>(XAmzTargetGetCommentsForComparedCommit);
