import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locationSchema, type Location } from "./location.js";

export type PostCommentForPullRequestInput = {
  /** The system-generated ID of the pull request. To get this ID, use ListPullRequests. */
  pullRequestId: string;
  /** The name of the repository where you want to post a comment on a pull request. */
  repositoryName: string;
  /**
   * The full commit ID of the commit in the destination branch that was the tip of the branch at
   * the time the pull request was created.
   */
  beforeCommitId: string;
  /**
   * The full commit ID of the commit in the source branch that is the current tip of the branch for
   * the pull request when you post the comment.
   */
  afterCommitId: string;
  location?: Location;
  /** The content of your comment on the change. */
  content: string;
  /**
   * A unique, client-generated idempotency token that, when provided in a request, ensures the
   * request cannot be repeated with a changed parameter. If a request is received with the same
   * parameters and a token is included, the request returns information about the initial request
   * that used that token.
   */
  clientRequestToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postCommentForPullRequestInputSchema: Schema<PostCommentForPullRequestInput> =
  s.object<PostCommentForPullRequestInput>(
    {
      pullRequestId: s.string(),
      repositoryName: s.string(),
      beforeCommitId: s.string(),
      afterCommitId: s.string(),
      location: s.optional(s.lazy(() => locationSchema)),
      content: s.string(),
      clientRequestToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
