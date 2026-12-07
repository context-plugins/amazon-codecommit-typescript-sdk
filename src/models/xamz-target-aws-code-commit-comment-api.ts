import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCodeCommitCommentApi = {
  CodeCommit20150413GetComment: "CodeCommit_20150413.GetComment",
} as const;
export type XAmzTargetAwsCodeCommitCommentApi =
  | (typeof XAmzTargetAwsCodeCommitCommentApi)[keyof typeof XAmzTargetAwsCodeCommitCommentApi]
  | (string & {});

export const xAmzTargetAwsCodeCommitCommentApiSchema: EnumSchema<XAmzTargetAwsCodeCommitCommentApi> =
  s.enumOf<XAmzTargetAwsCodeCommitCommentApi>(XAmzTargetAwsCodeCommitCommentApi);
