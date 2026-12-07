import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MergePullRequestByFastForwardInput = {
  /** The system-generated ID of the pull request. To get this ID, use ListPullRequests. */
  pullRequestId: string;
  /** The name of the repository where the pull request was created. */
  repositoryName: string;
  /**
   * The full commit ID of the original or updated commit in the pull request source branch. Pass
   * this value if you want an exception thrown if the current commit ID of the tip of the source
   * branch does not match this commit ID.
   */
  sourceCommitId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mergePullRequestByFastForwardInputSchema: Schema<MergePullRequestByFastForwardInput> =
  s.object<MergePullRequestByFastForwardInput>(
    {
      pullRequestId: s.string(),
      repositoryName: s.string(),
      sourceCommitId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
