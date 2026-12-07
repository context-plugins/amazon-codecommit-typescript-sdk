import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListRepositories = {
  CodeCommit20150413ListRepositories: "CodeCommit_20150413.ListRepositories",
} as const;
export type XAmzTargetListRepositories =
  | (typeof XAmzTargetListRepositories)[keyof typeof XAmzTargetListRepositories]
  | (string & {});

export const xAmzTargetListRepositoriesSchema: EnumSchema<XAmzTargetListRepositories> =
  s.enumOf<XAmzTargetListRepositories>(XAmzTargetListRepositories);
