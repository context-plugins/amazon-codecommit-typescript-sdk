import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPostCommentForPullRequest = {
  CodeCommit20150413PostCommentForPullRequest: "CodeCommit_20150413.PostCommentForPullRequest",
} as const;
export type XAmzTargetPostCommentForPullRequest =
  | (typeof XAmzTargetPostCommentForPullRequest)[keyof typeof XAmzTargetPostCommentForPullRequest]
  | (string & {});

export const xAmzTargetPostCommentForPullRequestSchema: EnumSchema<XAmzTargetPostCommentForPullRequest> =
  s.enumOf<XAmzTargetPostCommentForPullRequest>(XAmzTargetPostCommentForPullRequest);
