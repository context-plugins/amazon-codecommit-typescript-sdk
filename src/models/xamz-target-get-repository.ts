import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetRepository = {
  CodeCommit20150413GetRepository: "CodeCommit_20150413.GetRepository",
} as const;
export type XAmzTargetGetRepository =
  | (typeof XAmzTargetGetRepository)[keyof typeof XAmzTargetGetRepository]
  | (string & {});

export const xAmzTargetGetRepositorySchema: EnumSchema<XAmzTargetGetRepository> =
  s.enumOf<XAmzTargetGetRepository>(XAmzTargetGetRepository);
