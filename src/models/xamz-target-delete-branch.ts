import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteBranch = {
  CodeCommit20150413DeleteBranch: "CodeCommit_20150413.DeleteBranch",
} as const;
export type XAmzTargetDeleteBranch =
  | (typeof XAmzTargetDeleteBranch)[keyof typeof XAmzTargetDeleteBranch]
  | (string & {});

export const xAmzTargetDeleteBranchSchema: EnumSchema<XAmzTargetDeleteBranch> =
  s.enumOf<XAmzTargetDeleteBranch>(XAmzTargetDeleteBranch);
