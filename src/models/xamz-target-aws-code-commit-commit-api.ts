import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCodeCommitCommitApi = {
  CodeCommit20150413BatchGetCommits: "CodeCommit_20150413.BatchGetCommits",
} as const;
export type XAmzTargetAwsCodeCommitCommitApi =
  | (typeof XAmzTargetAwsCodeCommitCommitApi)[keyof typeof XAmzTargetAwsCodeCommitCommitApi]
  | (string & {});

export const xAmzTargetAwsCodeCommitCommitApiSchema: EnumSchema<XAmzTargetAwsCodeCommitCommitApi> =
  s.enumOf<XAmzTargetAwsCodeCommitCommitApi>(XAmzTargetAwsCodeCommitCommitApi);
