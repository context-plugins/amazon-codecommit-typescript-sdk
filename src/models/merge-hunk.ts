import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mergeHunkDetailSchema, type MergeHunkDetail } from "./merge-hunk-detail.js";

export type MergeHunk = {
  /**
   * A Boolean value indicating whether a combination of hunks contains a conflict. Conflicts occur
   * when the same file or the same lines in a file were modified in both the source and destination
   * of a merge or pull request. Valid values include true, false, and null. True when the hunk
   * represents a conflict and one or more files contains a line conflict. File mode conflicts in a
   * merge do not set this to true.
   */
  isConflict?: boolean;
  source?: MergeHunkDetail;
  destination?: MergeHunkDetail;
  base?: MergeHunkDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mergeHunkSchema: Schema<MergeHunk> = s.object<MergeHunk>(
  {
    isConflict: s.optional(s.boolean()),
    source: s.optional(s.lazy(() => mergeHunkDetailSchema)),
    destination: s.optional(s.lazy(() => mergeHunkDetailSchema)),
    base: s.optional(s.lazy(() => mergeHunkDetailSchema)),
  },
  { additionalProperties: s.json() },
);
