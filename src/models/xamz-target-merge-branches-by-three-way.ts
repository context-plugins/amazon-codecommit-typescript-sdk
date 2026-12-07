import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetMergeBranchesByThreeWay = {
  CodeCommit20150413MergeBranchesByThreeWay: "CodeCommit_20150413.MergeBranchesByThreeWay",
} as const;
export type XAmzTargetMergeBranchesByThreeWay =
  | (typeof XAmzTargetMergeBranchesByThreeWay)[keyof typeof XAmzTargetMergeBranchesByThreeWay]
  | (string & {});

export const xAmzTargetMergeBranchesByThreeWaySchema: EnumSchema<XAmzTargetMergeBranchesByThreeWay> =
  s.enumOf<XAmzTargetMergeBranchesByThreeWay>(XAmzTargetMergeBranchesByThreeWay);
