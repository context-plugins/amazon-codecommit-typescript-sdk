import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCodeCommitFileApi = {
  CodeCommit20150413DeleteFile: "CodeCommit_20150413.DeleteFile",
} as const;
export type XAmzTargetAwsCodeCommitFileApi =
  | (typeof XAmzTargetAwsCodeCommitFileApi)[keyof typeof XAmzTargetAwsCodeCommitFileApi]
  | (string & {});

export const xAmzTargetAwsCodeCommitFileApiSchema: EnumSchema<XAmzTargetAwsCodeCommitFileApi> =
  s.enumOf<XAmzTargetAwsCodeCommitFileApi>(XAmzTargetAwsCodeCommitFileApi);
