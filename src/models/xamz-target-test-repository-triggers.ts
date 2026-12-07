import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetTestRepositoryTriggers = {
  CodeCommit20150413TestRepositoryTriggers: "CodeCommit_20150413.TestRepositoryTriggers",
} as const;
export type XAmzTargetTestRepositoryTriggers =
  | (typeof XAmzTargetTestRepositoryTriggers)[keyof typeof XAmzTargetTestRepositoryTriggers]
  | (string & {});

export const xAmzTargetTestRepositoryTriggersSchema: EnumSchema<XAmzTargetTestRepositoryTriggers> =
  s.enumOf<XAmzTargetTestRepositoryTriggers>(XAmzTargetTestRepositoryTriggers);
