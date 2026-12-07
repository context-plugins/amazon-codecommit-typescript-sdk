import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdatePullRequestTitle = {
  CodeCommit20150413UpdatePullRequestTitle: "CodeCommit_20150413.UpdatePullRequestTitle",
} as const;
export type XAmzTargetUpdatePullRequestTitle =
  | (typeof XAmzTargetUpdatePullRequestTitle)[keyof typeof XAmzTargetUpdatePullRequestTitle]
  | (string & {});

export const xAmzTargetUpdatePullRequestTitleSchema: EnumSchema<XAmzTargetUpdatePullRequestTitle> =
  s.enumOf<XAmzTargetUpdatePullRequestTitle>(XAmzTargetUpdatePullRequestTitle);
