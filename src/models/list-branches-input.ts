import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListBranchesInput = {
  /** The name of the repository that contains the branches. */
  repositoryName: string;
  /** An enumeration token that allows the operation to batch the results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBranchesInputSchema: Schema<ListBranchesInput> = s.object<ListBranchesInput>(
  {
    repositoryName: s.string(),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
