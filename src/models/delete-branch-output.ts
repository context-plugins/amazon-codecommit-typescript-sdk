import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { branchInfoSchema, type BranchInfo } from "./branch-info.js";

export type DeleteBranchOutput = {
  deletedBranch?: BranchInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBranchOutputSchema: Schema<DeleteBranchOutput> = s.object<DeleteBranchOutput>(
  {
    deletedBranch: s.optional(s.lazy(() => branchInfoSchema)),
  },
  { additionalProperties: s.json() },
);
