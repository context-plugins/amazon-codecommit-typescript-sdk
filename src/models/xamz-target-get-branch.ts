import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetBranch = {
  CodeCommit20150413GetBranch: "CodeCommit_20150413.GetBranch",
} as const;
export type XAmzTargetGetBranch =
  | (typeof XAmzTargetGetBranch)[keyof typeof XAmzTargetGetBranch]
  | (string & {});

export const xAmzTargetGetBranchSchema: EnumSchema<XAmzTargetGetBranch> =
  s.enumOf<XAmzTargetGetBranch>(XAmzTargetGetBranch);
