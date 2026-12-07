import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribePullRequestEvents = {
  CodeCommit20150413DescribePullRequestEvents: "CodeCommit_20150413.DescribePullRequestEvents",
} as const;
export type XAmzTargetDescribePullRequestEvents =
  | (typeof XAmzTargetDescribePullRequestEvents)[keyof typeof XAmzTargetDescribePullRequestEvents]
  | (string & {});

export const xAmzTargetDescribePullRequestEventsSchema: EnumSchema<XAmzTargetDescribePullRequestEvents> =
  s.enumOf<XAmzTargetDescribePullRequestEvents>(XAmzTargetDescribePullRequestEvents);
