import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutFile = {
  CodeCommit20150413PutFile: "CodeCommit_20150413.PutFile",
} as const;
export type XAmzTargetPutFile = (typeof XAmzTargetPutFile)[keyof typeof XAmzTargetPutFile] | (string & {});

export const xAmzTargetPutFileSchema: EnumSchema<XAmzTargetPutFile> =
  s.enumOf<XAmzTargetPutFile>(XAmzTargetPutFile);
