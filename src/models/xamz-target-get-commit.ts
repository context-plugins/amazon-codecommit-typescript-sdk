import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCommit = {
  CodeCommit20150413GetCommit: "CodeCommit_20150413.GetCommit",
} as const;
export type XAmzTargetGetCommit =
  | (typeof XAmzTargetGetCommit)[keyof typeof XAmzTargetGetCommit]
  | (string & {});

export const xAmzTargetGetCommitSchema: EnumSchema<XAmzTargetGetCommit> =
  s.enumOf<XAmzTargetGetCommit>(XAmzTargetGetCommit);
