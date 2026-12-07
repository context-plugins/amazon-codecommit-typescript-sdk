import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDifferences = {
  CodeCommit20150413GetDifferences: "CodeCommit_20150413.GetDifferences",
} as const;
export type XAmzTargetGetDifferences =
  | (typeof XAmzTargetGetDifferences)[keyof typeof XAmzTargetGetDifferences]
  | (string & {});

export const xAmzTargetGetDifferencesSchema: EnumSchema<XAmzTargetGetDifferences> =
  s.enumOf<XAmzTargetGetDifferences>(XAmzTargetGetDifferences);
