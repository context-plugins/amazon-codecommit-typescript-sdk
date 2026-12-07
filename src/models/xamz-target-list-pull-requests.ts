import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPullRequests = {
  CodeCommit20150413ListPullRequests: "CodeCommit_20150413.ListPullRequests",
} as const;
export type XAmzTargetListPullRequests =
  | (typeof XAmzTargetListPullRequests)[keyof typeof XAmzTargetListPullRequests]
  | (string & {});

export const xAmzTargetListPullRequestsSchema: EnumSchema<XAmzTargetListPullRequests> =
  s.enumOf<XAmzTargetListPullRequests>(XAmzTargetListPullRequests);
