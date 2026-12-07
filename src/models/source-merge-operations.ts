import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operation (add, modify, or delete) on a file in the source of a merge or pull request. */
export const SourceMergeOperations = {
  A: "A",
  M: "M",
  D: "D",
} as const;
export type SourceMergeOperations =
  | (typeof SourceMergeOperations)[keyof typeof SourceMergeOperations]
  | (string & {});

export const sourceMergeOperationsSchema: EnumSchema<SourceMergeOperations> =
  s.enumOf<SourceMergeOperations>(SourceMergeOperations);
