import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdatePullRequestDescription = {
  CodeCommit20150413UpdatePullRequestDescription: "CodeCommit_20150413.UpdatePullRequestDescription",
} as const;
export type XAmzTargetUpdatePullRequestDescription =
  | (typeof XAmzTargetUpdatePullRequestDescription)[keyof typeof XAmzTargetUpdatePullRequestDescription]
  | (string & {});

export const xAmzTargetUpdatePullRequestDescriptionSchema: EnumSchema<XAmzTargetUpdatePullRequestDescription> =
  s.enumOf<XAmzTargetUpdatePullRequestDescription>(XAmzTargetUpdatePullRequestDescription);
