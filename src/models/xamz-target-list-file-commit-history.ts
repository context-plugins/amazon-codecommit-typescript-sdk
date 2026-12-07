import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListFileCommitHistory = {
  CodeCommit20150413ListFileCommitHistory: "CodeCommit_20150413.ListFileCommitHistory",
} as const;
export type XAmzTargetListFileCommitHistory =
  | (typeof XAmzTargetListFileCommitHistory)[keyof typeof XAmzTargetListFileCommitHistory]
  | (string & {});

export const xAmzTargetListFileCommitHistorySchema: EnumSchema<XAmzTargetListFileCommitHistory> =
  s.enumOf<XAmzTargetListFileCommitHistory>(XAmzTargetListFileCommitHistory);
