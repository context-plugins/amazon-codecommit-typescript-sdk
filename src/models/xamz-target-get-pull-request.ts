import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetPullRequest = {
  CodeCommit20150413GetPullRequest: "CodeCommit_20150413.GetPullRequest",
} as const;
export type XAmzTargetGetPullRequest =
  | (typeof XAmzTargetGetPullRequest)[keyof typeof XAmzTargetGetPullRequest]
  | (string & {});

export const xAmzTargetGetPullRequestSchema: EnumSchema<XAmzTargetGetPullRequest> =
  s.enumOf<XAmzTargetGetPullRequest>(XAmzTargetGetPullRequest);
