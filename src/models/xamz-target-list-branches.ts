import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListBranches = {
  CodeCommit20150413ListBranches: "CodeCommit_20150413.ListBranches",
} as const;
export type XAmzTargetListBranches =
  | (typeof XAmzTargetListBranches)[keyof typeof XAmzTargetListBranches]
  | (string & {});

export const xAmzTargetListBranchesSchema: EnumSchema<XAmzTargetListBranches> =
  s.enumOf<XAmzTargetListBranches>(XAmzTargetListBranches);
