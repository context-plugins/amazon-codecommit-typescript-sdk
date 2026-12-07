import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MergeBranchesByFastForwardInput = {
  /** The name of the repository where you want to merge two branches. */
  repositoryName: string;
  /**
   * The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for
   * example, a branch name or a full commit ID).
   */
  sourceCommitSpecifier: string;
  /**
   * The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for
   * example, a branch name or a full commit ID).
   */
  destinationCommitSpecifier: string;
  /** The branch where the merge is applied. */
  targetBranch?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mergeBranchesByFastForwardInputSchema: Schema<MergeBranchesByFastForwardInput> =
  s.object<MergeBranchesByFastForwardInput>(
    {
      repositoryName: s.string(),
      sourceCommitSpecifier: s.string(),
      destinationCommitSpecifier: s.string(),
      targetBranch: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
