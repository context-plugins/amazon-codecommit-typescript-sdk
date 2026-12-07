import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pullRequestStatusListPullRequestsInputSchema,
  type PullRequestStatusListPullRequestsInput,
} from "./pull-request-status-list-pull-requests-input.js";

export type ListPullRequestsInput = {
  /** The name of the repository for which you want to list pull requests. */
  repositoryName: string;
  /**
   * Optional. The Amazon Resource Name (ARN) of the user who created the pull request. If used,
   * this filters the results to pull requests created by that user.
   */
  authorArn?: string;
  /**
   * Optional. The status of the pull request. If used, this refines the results to the pull
   * requests that match the specified status.
   */
  pullRequestStatus?: PullRequestStatusListPullRequestsInput;
  /**
   * An enumeration token that, when provided in a request, returns the next batch of the results.
   */
  nextToken?: string;
  /** A non-zero, non-negative integer used to limit the number of returned results. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPullRequestsInputSchema: Schema<ListPullRequestsInput> = s.object<ListPullRequestsInput>(
  {
    repositoryName: s.string(),
    authorArn: s.optional(s.string()),
    pullRequestStatus: s.optional(s.lazy(() => pullRequestStatusListPullRequestsInputSchema)),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
