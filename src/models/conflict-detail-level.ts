import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which
 * returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL
 * is specified, a conflict is considered not mergeable if the same file in both branches has
 * differences on the same line.
 */
export const ConflictDetailLevel = {
  FileLevel: "FILE_LEVEL",
  LineLevel: "LINE_LEVEL",
} as const;
export type ConflictDetailLevel =
  | (typeof ConflictDetailLevel)[keyof typeof ConflictDetailLevel]
  | (string & {});

export const conflictDetailLevelSchema: EnumSchema<ConflictDetailLevel> =
  s.enumOf<ConflictDetailLevel>(ConflictDetailLevel);
