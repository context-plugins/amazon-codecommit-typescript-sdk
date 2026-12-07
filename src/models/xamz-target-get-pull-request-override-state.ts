import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetPullRequestOverrideState = {
  CodeCommit20150413GetPullRequestOverrideState: "CodeCommit_20150413.GetPullRequestOverrideState",
} as const;
export type XAmzTargetGetPullRequestOverrideState =
  | (typeof XAmzTargetGetPullRequestOverrideState)[keyof typeof XAmzTargetGetPullRequestOverrideState]
  | (string & {});

export const xAmzTargetGetPullRequestOverrideStateSchema: EnumSchema<XAmzTargetGetPullRequestOverrideState> =
  s.enumOf<XAmzTargetGetPullRequestOverrideState>(XAmzTargetGetPullRequestOverrideState);
