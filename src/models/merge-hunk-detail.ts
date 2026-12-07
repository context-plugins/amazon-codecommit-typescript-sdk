import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MergeHunkDetail = {
  /** The start position of the hunk in the merge result. */
  startLine?: number;
  /** The end position of the hunk in the merge result. */
  endLine?: number;
  /** The base-64 encoded content of the hunk merged region that might contain a conflict. */
  hunkContent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mergeHunkDetailSchema: Schema<MergeHunkDetail> = s.object<MergeHunkDetail>(
  {
    startLine: s.optional(s.int()),
    endLine: s.optional(s.int()),
    hunkContent: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
