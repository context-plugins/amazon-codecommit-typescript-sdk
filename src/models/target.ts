import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Target = {
  /** The name of the repository that contains the pull request. */
  repositoryName: string;
  /**
   * The branch of the repository that contains the changes for the pull request. Also known as the
   * source branch.
   */
  sourceReference: string;
  /**
   * The branch of the repository where the pull request changes are merged. Also known as the
   * destination branch.
   */
  destinationReference?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetSchema: Schema<Target> = s.object<Target>(
  {
    repositoryName: s.string(),
    sourceReference: s.string(),
    destinationReference: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
