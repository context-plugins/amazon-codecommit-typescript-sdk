import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCodeCommitRepositoryApi = {
  CodeCommit20150413BatchGetRepositories: "CodeCommit_20150413.BatchGetRepositories",
} as const;
export type XAmzTargetAwsCodeCommitRepositoryApi =
  | (typeof XAmzTargetAwsCodeCommitRepositoryApi)[keyof typeof XAmzTargetAwsCodeCommitRepositoryApi]
  | (string & {});

export const xAmzTargetAwsCodeCommitRepositoryApiSchema: EnumSchema<XAmzTargetAwsCodeCommitRepositoryApi> =
  s.enumOf<XAmzTargetAwsCodeCommitRepositoryApi>(XAmzTargetAwsCodeCommitRepositoryApi);
