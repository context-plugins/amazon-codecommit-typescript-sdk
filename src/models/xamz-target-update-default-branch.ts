import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDefaultBranch = {
  CodeCommit20150413UpdateDefaultBranch: "CodeCommit_20150413.UpdateDefaultBranch",
} as const;
export type XAmzTargetUpdateDefaultBranch =
  | (typeof XAmzTargetUpdateDefaultBranch)[keyof typeof XAmzTargetUpdateDefaultBranch]
  | (string & {});

export const xAmzTargetUpdateDefaultBranchSchema: EnumSchema<XAmzTargetUpdateDefaultBranch> =
  s.enumOf<XAmzTargetUpdateDefaultBranch>(XAmzTargetUpdateDefaultBranch);
