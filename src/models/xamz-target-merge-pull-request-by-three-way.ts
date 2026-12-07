import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetMergePullRequestByThreeWay = {
  CodeCommit20150413MergePullRequestByThreeWay: "CodeCommit_20150413.MergePullRequestByThreeWay",
} as const;
export type XAmzTargetMergePullRequestByThreeWay =
  | (typeof XAmzTargetMergePullRequestByThreeWay)[keyof typeof XAmzTargetMergePullRequestByThreeWay]
  | (string & {});

export const xAmzTargetMergePullRequestByThreeWaySchema: EnumSchema<XAmzTargetMergePullRequestByThreeWay> =
  s.enumOf<XAmzTargetMergePullRequestByThreeWay>(XAmzTargetMergePullRequestByThreeWay);
