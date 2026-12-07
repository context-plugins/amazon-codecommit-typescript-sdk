import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetBranchInput = {
  /**
   * The name of the repository that contains the branch for which you want to retrieve information.
   */
  repositoryName?: string;
  /** The name of the branch for which you want to retrieve information. */
  branchName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBranchInputSchema: Schema<GetBranchInput> = s.object<GetBranchInput>(
  {
    repositoryName: s.optional(s.string()),
    branchName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
