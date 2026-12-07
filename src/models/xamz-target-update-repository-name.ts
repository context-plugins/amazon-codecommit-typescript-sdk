import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateRepositoryName = {
  CodeCommit20150413UpdateRepositoryName: "CodeCommit_20150413.UpdateRepositoryName",
} as const;
export type XAmzTargetUpdateRepositoryName =
  | (typeof XAmzTargetUpdateRepositoryName)[keyof typeof XAmzTargetUpdateRepositoryName]
  | (string & {});

export const xAmzTargetUpdateRepositoryNameSchema: EnumSchema<XAmzTargetUpdateRepositoryName> =
  s.enumOf<XAmzTargetUpdateRepositoryName>(XAmzTargetUpdateRepositoryName);
