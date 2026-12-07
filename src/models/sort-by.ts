import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The criteria used to sort the results of a list repositories operation. */
export const SortBy = {
  RepositoryName: "repositoryName",
  LastModifiedDate: "lastModifiedDate",
} as const;
export type SortBy = (typeof SortBy)[keyof typeof SortBy] | (string & {});

export const sortBySchema: EnumSchema<SortBy> = s.enumOf<SortBy>(SortBy);
