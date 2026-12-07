import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteRepository = {
  CodeCommit20150413DeleteRepository: "CodeCommit_20150413.DeleteRepository",
} as const;
export type XAmzTargetDeleteRepository =
  | (typeof XAmzTargetDeleteRepository)[keyof typeof XAmzTargetDeleteRepository]
  | (string & {});

export const xAmzTargetDeleteRepositorySchema: EnumSchema<XAmzTargetDeleteRepository> =
  s.enumOf<XAmzTargetDeleteRepository>(XAmzTargetDeleteRepository);
