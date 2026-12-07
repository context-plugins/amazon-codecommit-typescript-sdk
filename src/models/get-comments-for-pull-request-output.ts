import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commentsForPullRequestSchema, type CommentsForPullRequest } from "./comments-for-pull-request.js";

export type GetCommentsForPullRequestOutput = {
  /** An array of comment objects on the pull request. */
  commentsForPullRequestData?: CommentsForPullRequest[];
  /** An enumeration token that can be used in a request to return the next batch of the results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCommentsForPullRequestOutputSchema: Schema<GetCommentsForPullRequestOutput> =
  s.object<GetCommentsForPullRequestOutput>(
    {
      commentsForPullRequestData: s.optional(s.array(s.lazy(() => commentsForPullRequestSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
