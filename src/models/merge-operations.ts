import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationMergeOperationsSchema,
  type DestinationMergeOperations,
} from "./destination-merge-operations.js";
import { sourceMergeOperationsSchema, type SourceMergeOperations } from "./source-merge-operations.js";

export type MergeOperations = {
  /** The operation (add, modify, or delete) on a file in the source of a merge or pull request. */
  source?: SourceMergeOperations;
  /** The operation on a file in the destination of a merge or pull request. */
  destination?: DestinationMergeOperations;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mergeOperationsSchema: Schema<MergeOperations> = s.object<MergeOperations>(
  {
    source: s.optional(s.lazy(() => sourceMergeOperationsSchema)),
    destination: s.optional(s.lazy(() => destinationMergeOperationsSchema)),
  },
  { additionalProperties: s.json() },
);
