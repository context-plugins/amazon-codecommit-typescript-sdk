import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateDefaultBranchInput = {
  /** The name of the repository for which you want to set or change the default branch. */
  repositoryName: string;
  /** The name of the branch to set as the default branch. */
  defaultBranchName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDefaultBranchInputSchema: Schema<UpdateDefaultBranchInput> =
  s.object<UpdateDefaultBranchInput>(
    {
      repositoryName: s.string(),
      defaultBranchName: s.string(),
    },
    { additionalProperties: s.json() },
  );
