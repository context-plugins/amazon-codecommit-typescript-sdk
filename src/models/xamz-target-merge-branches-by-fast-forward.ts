import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetMergeBranchesByFastForward = {
  CodeCommit20150413MergeBranchesByFastForward: "CodeCommit_20150413.MergeBranchesByFastForward",
} as const;
export type XAmzTargetMergeBranchesByFastForward =
  | (typeof XAmzTargetMergeBranchesByFastForward)[keyof typeof XAmzTargetMergeBranchesByFastForward]
  | (string & {});

export const xAmzTargetMergeBranchesByFastForwardSchema: EnumSchema<XAmzTargetMergeBranchesByFastForward> =
  s.enumOf<XAmzTargetMergeBranchesByFastForward>(XAmzTargetMergeBranchesByFastForward);
