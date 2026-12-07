import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pullRequestEventSchema, type PullRequestEvent } from "./pull-request-event.js";

export type DescribePullRequestEventsOutput = {
  /** Information about the pull request events. */
  pullRequestEvents: PullRequestEvent[];
  /** An enumeration token that can be used in a request to return the next batch of the results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePullRequestEventsOutputSchema: Schema<DescribePullRequestEventsOutput> =
  s.object<DescribePullRequestEventsOutput>(
    {
      pullRequestEvents: s.array(s.lazy(() => pullRequestEventSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
