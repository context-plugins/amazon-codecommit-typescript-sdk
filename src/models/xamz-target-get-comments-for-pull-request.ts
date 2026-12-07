import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCommentsForPullRequest = {
  CodeCommit20150413GetCommentsForPullRequest: "CodeCommit_20150413.GetCommentsForPullRequest",
} as const;
export type XAmzTargetGetCommentsForPullRequest =
  | (typeof XAmzTargetGetCommentsForPullRequest)[keyof typeof XAmzTargetGetCommentsForPullRequest]
  | (string & {});

export const xAmzTargetGetCommentsForPullRequestSchema: EnumSchema<XAmzTargetGetCommentsForPullRequest> =
  s.enumOf<XAmzTargetGetCommentsForPullRequest>(XAmzTargetGetCommentsForPullRequest);
