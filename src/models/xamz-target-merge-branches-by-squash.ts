import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetMergeBranchesBySquash = {
  CodeCommit20150413MergeBranchesBySquash: "CodeCommit_20150413.MergeBranchesBySquash",
} as const;
export type XAmzTargetMergeBranchesBySquash =
  | (typeof XAmzTargetMergeBranchesBySquash)[keyof typeof XAmzTargetMergeBranchesBySquash]
  | (string & {});

export const xAmzTargetMergeBranchesBySquashSchema: EnumSchema<XAmzTargetMergeBranchesBySquash> =
  s.enumOf<XAmzTargetMergeBranchesBySquash>(XAmzTargetMergeBranchesBySquash);
