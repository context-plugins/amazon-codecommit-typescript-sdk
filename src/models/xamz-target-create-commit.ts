import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateCommit = {
  CodeCommit20150413CreateCommit: "CodeCommit_20150413.CreateCommit",
} as const;
export type XAmzTargetCreateCommit =
  | (typeof XAmzTargetCreateCommit)[keyof typeof XAmzTargetCreateCommit]
  | (string & {});

export const xAmzTargetCreateCommitSchema: EnumSchema<XAmzTargetCreateCommit> =
  s.enumOf<XAmzTargetCreateCommit>(XAmzTargetCreateCommit);
