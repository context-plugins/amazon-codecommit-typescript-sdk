import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetFile = {
  CodeCommit20150413GetFile: "CodeCommit_20150413.GetFile",
} as const;
export type XAmzTargetGetFile = (typeof XAmzTargetGetFile)[keyof typeof XAmzTargetGetFile] | (string & {});

export const xAmzTargetGetFileSchema: EnumSchema<XAmzTargetGetFile> =
  s.enumOf<XAmzTargetGetFile>(XAmzTargetGetFile);
