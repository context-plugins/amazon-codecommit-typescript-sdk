import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetMergePullRequestBySquash = {
  CodeCommit20150413MergePullRequestBySquash: "CodeCommit_20150413.MergePullRequestBySquash",
} as const;
export type XAmzTargetMergePullRequestBySquash =
  | (typeof XAmzTargetMergePullRequestBySquash)[keyof typeof XAmzTargetMergePullRequestBySquash]
  | (string & {});

export const xAmzTargetMergePullRequestBySquashSchema: EnumSchema<XAmzTargetMergePullRequestBySquash> =
  s.enumOf<XAmzTargetMergePullRequestBySquash>(XAmzTargetMergePullRequestBySquash);
