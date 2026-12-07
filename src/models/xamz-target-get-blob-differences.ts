import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetBlobDifferences = {
  CodeCommit20150413GetBlobDifferences: "CodeCommit_20150413.GetBlobDifferences",
} as const;
export type XAmzTargetGetBlobDifferences =
  | (typeof XAmzTargetGetBlobDifferences)[keyof typeof XAmzTargetGetBlobDifferences]
  | (string & {});

export const xAmzTargetGetBlobDifferencesSchema: EnumSchema<XAmzTargetGetBlobDifferences> =
  s.enumOf<XAmzTargetGetBlobDifferences>(XAmzTargetGetBlobDifferences);
