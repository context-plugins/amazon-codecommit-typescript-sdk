import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateRepository = {
  CodeCommit20150413CreateRepository: "CodeCommit_20150413.CreateRepository",
} as const;
export type XAmzTargetCreateRepository =
  | (typeof XAmzTargetCreateRepository)[keyof typeof XAmzTargetCreateRepository]
  | (string & {});

export const xAmzTargetCreateRepositorySchema: EnumSchema<XAmzTargetCreateRepository> =
  s.enumOf<XAmzTargetCreateRepository>(XAmzTargetCreateRepository);
