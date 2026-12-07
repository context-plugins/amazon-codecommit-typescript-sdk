import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operation on a file in the destination of a merge or pull request. */
export const DestinationMergeOperations = {
  A: "A",
  M: "M",
  D: "D",
} as const;
export type DestinationMergeOperations =
  | (typeof DestinationMergeOperations)[keyof typeof DestinationMergeOperations]
  | (string & {});

export const destinationMergeOperationsSchema: EnumSchema<DestinationMergeOperations> =
  s.enumOf<DestinationMergeOperations>(DestinationMergeOperations);
