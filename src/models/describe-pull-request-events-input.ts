import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pullRequestEventTypeSchema, type PullRequestEventType } from "./pull-request-event-type.js";

export type DescribePullRequestEventsInput = {
  /** The system-generated ID of the pull request. To get this ID, use ListPullRequests. */
  pullRequestId: string;
  /** Optional. The pull request event type about which you want to return information. */
  pullRequestEventType?: PullRequestEventType;
  /**
   * The Amazon Resource Name (ARN) of the user whose actions resulted in the event. Examples
   * include updating the pull request with more commits or changing the status of a pull request.
   */
  actorArn?: string;
  /**
   * An enumeration token that, when provided in a request, returns the next batch of the results.
   */
  nextToken?: string;
  /**
   * A non-zero, non-negative integer used to limit the number of returned results. The default is
   * 100 events, which is also the maximum number of events that can be returned in a result.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePullRequestEventsInputSchema: Schema<DescribePullRequestEventsInput> =
  s.object<DescribePullRequestEventsInput>(
    {
      pullRequestId: s.string(),
      pullRequestEventType: s.optional(s.lazy(() => pullRequestEventTypeSchema)),
      actorArn: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
