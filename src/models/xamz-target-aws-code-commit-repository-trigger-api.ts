import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCodeCommitRepositoryTriggerApi = {
  CodeCommit20150413GetRepositoryTriggers: "CodeCommit_20150413.GetRepositoryTriggers",
} as const;
export type XAmzTargetAwsCodeCommitRepositoryTriggerApi =
  | (typeof XAmzTargetAwsCodeCommitRepositoryTriggerApi)[keyof typeof XAmzTargetAwsCodeCommitRepositoryTriggerApi]
  | (string & {});

export const xAmzTargetAwsCodeCommitRepositoryTriggerApiSchema: EnumSchema<XAmzTargetAwsCodeCommitRepositoryTriggerApi> =
  s.enumOf<XAmzTargetAwsCodeCommitRepositoryTriggerApi>(XAmzTargetAwsCodeCommitRepositoryTriggerApi);
