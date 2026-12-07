import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetFolder = {
  CodeCommit20150413GetFolder: "CodeCommit_20150413.GetFolder",
} as const;
export type XAmzTargetGetFolder =
  | (typeof XAmzTargetGetFolder)[keyof typeof XAmzTargetGetFolder]
  | (string & {});

export const xAmzTargetGetFolderSchema: EnumSchema<XAmzTargetGetFolder> =
  s.enumOf<XAmzTargetGetFolder>(XAmzTargetGetFolder);
