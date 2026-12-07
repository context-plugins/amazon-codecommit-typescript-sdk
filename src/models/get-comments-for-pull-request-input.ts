import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCommentsForPullRequestInput = {
  /** The system-generated ID of the pull request. To get this ID, use ListPullRequests. */
  pullRequestId: string;
  /**
   * The name of the repository that contains the pull request. Requirement is conditional:
   * repositoryName must be specified when beforeCommitId and afterCommitId are included.
   */
  repositoryName?: string;
  /**
   * The full commit ID of the commit in the destination branch that was the tip of the branch at
   * the time the pull request was created. Requirement is conditional: beforeCommitId must be
   * specified when repositoryName is included.
   */
  beforeCommitId?: string;
  /**
   * The full commit ID of the commit in the source branch that was the tip of the branch at the
   * time the comment was made. Requirement is conditional: afterCommitId must be specified when
   * repositoryName is included.
   */
  afterCommitId?: string;
  /**
   * An enumeration token that, when provided in a request, returns the next batch of the results.
   */
  nextToken?: string;
  /**
   * A non-zero, non-negative integer used to limit the number of returned results. The default is
   * 100 comments. You can return up to 500 comments with a single request.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCommentsForPullRequestInputSchema: Schema<GetCommentsForPullRequestInput> =
  s.object<GetCommentsForPullRequestInput>(
    {
      pullRequestId: s.string(),
      repositoryName: s.optional(s.string()),
      beforeCommitId: s.optional(s.string()),
      afterCommitId: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
