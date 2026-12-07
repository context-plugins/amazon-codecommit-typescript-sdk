import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateRepositoryDescription = {
  CodeCommit20150413UpdateRepositoryDescription: "CodeCommit_20150413.UpdateRepositoryDescription",
} as const;
export type XAmzTargetUpdateRepositoryDescription =
  | (typeof XAmzTargetUpdateRepositoryDescription)[keyof typeof XAmzTargetUpdateRepositoryDescription]
  | (string & {});

export const xAmzTargetUpdateRepositoryDescriptionSchema: EnumSchema<XAmzTargetUpdateRepositoryDescription> =
  s.enumOf<XAmzTargetUpdateRepositoryDescription>(XAmzTargetUpdateRepositoryDescription);
