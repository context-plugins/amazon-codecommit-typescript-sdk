import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diffChangeSchema, type DiffChange } from "./diff-change.js";

export type DiffHunk = {
  /**
   * The 1-based line number in the before blob where this hunk begins. When the hunk consists
   * entirely of additions, beforeLineCount is 0.
   */
  beforeStartLine?: number;
  /** The number of lines from the before blob covered by this hunk, including any context lines. */
  beforeLineCount?: number;
  /**
   * The 1-based line number in the after blob where this hunk begins. When the hunk consists
   * entirely of deletions, afterLineCount is 0.
   */
  afterStartLine?: number;
  /** The number of lines from the after blob covered by this hunk, including any context lines. */
  afterLineCount?: number;
  /**
   * An ordered list of line-level changes that make up this hunk. Each entry indicates whether the
   * line is unchanged context, an addition, or a deletion.
   */
  changes?: DiffChange[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const diffHunkSchema: Schema<DiffHunk> = s.object<DiffHunk>(
  {
    beforeStartLine: s.optional(s.int()),
    beforeLineCount: s.optional(s.int()),
    afterStartLine: s.optional(s.int()),
    afterLineCount: s.optional(s.int()),
    changes: s.optional(s.array(s.lazy(() => diffChangeSchema))),
  },
  { additionalProperties: s.json() },
);
