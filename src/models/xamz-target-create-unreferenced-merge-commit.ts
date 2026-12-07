import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateUnreferencedMergeCommit = {
  CodeCommit20150413CreateUnreferencedMergeCommit: "CodeCommit_20150413.CreateUnreferencedMergeCommit",
} as const;
export type XAmzTargetCreateUnreferencedMergeCommit =
  | (typeof XAmzTargetCreateUnreferencedMergeCommit)[keyof typeof XAmzTargetCreateUnreferencedMergeCommit]
  | (string & {});

export const xAmzTargetCreateUnreferencedMergeCommitSchema: EnumSchema<XAmzTargetCreateUnreferencedMergeCommit> =
  s.enumOf<XAmzTargetCreateUnreferencedMergeCommit>(XAmzTargetCreateUnreferencedMergeCommit);
