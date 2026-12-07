import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetMergePullRequestByFastForward = {
  CodeCommit20150413MergePullRequestByFastForward: "CodeCommit_20150413.MergePullRequestByFastForward",
} as const;
export type XAmzTargetMergePullRequestByFastForward =
  | (typeof XAmzTargetMergePullRequestByFastForward)[keyof typeof XAmzTargetMergePullRequestByFastForward]
  | (string & {});

export const xAmzTargetMergePullRequestByFastForwardSchema: EnumSchema<XAmzTargetMergePullRequestByFastForward> =
  s.enumOf<XAmzTargetMergePullRequestByFastForward>(XAmzTargetMergePullRequestByFastForward);
