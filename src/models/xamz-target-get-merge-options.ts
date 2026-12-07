import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetMergeOptions = {
  CodeCommit20150413GetMergeOptions: "CodeCommit_20150413.GetMergeOptions",
} as const;
export type XAmzTargetGetMergeOptions =
  | (typeof XAmzTargetGetMergeOptions)[keyof typeof XAmzTargetGetMergeOptions]
  | (string & {});

export const xAmzTargetGetMergeOptionsSchema: EnumSchema<XAmzTargetGetMergeOptions> =
  s.enumOf<XAmzTargetGetMergeOptions>(XAmzTargetGetMergeOptions);
