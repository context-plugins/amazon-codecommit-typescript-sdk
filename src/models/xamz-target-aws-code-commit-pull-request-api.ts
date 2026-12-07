import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCodeCommitPullRequestApi = {
  CodeCommit20150413CreatePullRequest: "CodeCommit_20150413.CreatePullRequest",
} as const;
export type XAmzTargetAwsCodeCommitPullRequestApi =
  | (typeof XAmzTargetAwsCodeCommitPullRequestApi)[keyof typeof XAmzTargetAwsCodeCommitPullRequestApi]
  | (string & {});

export const xAmzTargetAwsCodeCommitPullRequestApiSchema: EnumSchema<XAmzTargetAwsCodeCommitPullRequestApi> =
  s.enumOf<XAmzTargetAwsCodeCommitPullRequestApi>(XAmzTargetAwsCodeCommitPullRequestApi);
