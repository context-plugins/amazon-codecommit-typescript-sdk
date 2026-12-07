import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListBranchesOutput = {
  /** The list of branch names. */
  branches?: string[];
  /** An enumeration token that returns the batch of the results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBranchesOutputSchema: Schema<ListBranchesOutput> = s.object<ListBranchesOutput>(
  {
    branches: s.optional(s.array(s.string())),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
