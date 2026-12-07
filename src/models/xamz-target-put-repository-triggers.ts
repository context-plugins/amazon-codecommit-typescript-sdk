import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutRepositoryTriggers = {
  CodeCommit20150413PutRepositoryTriggers: "CodeCommit_20150413.PutRepositoryTriggers",
} as const;
export type XAmzTargetPutRepositoryTriggers =
  | (typeof XAmzTargetPutRepositoryTriggers)[keyof typeof XAmzTargetPutRepositoryTriggers]
  | (string & {});

export const xAmzTargetPutRepositoryTriggersSchema: EnumSchema<XAmzTargetPutRepositoryTriggers> =
  s.enumOf<XAmzTargetPutRepositoryTriggers>(XAmzTargetPutRepositoryTriggers);
