import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetBlob = {
  CodeCommit20150413GetBlob: "CodeCommit_20150413.GetBlob",
} as const;
export type XAmzTargetGetBlob = (typeof XAmzTargetGetBlob)[keyof typeof XAmzTargetGetBlob] | (string & {});

export const xAmzTargetGetBlobSchema: EnumSchema<XAmzTargetGetBlob> =
  s.enumOf<XAmzTargetGetBlob>(XAmzTargetGetBlob);
