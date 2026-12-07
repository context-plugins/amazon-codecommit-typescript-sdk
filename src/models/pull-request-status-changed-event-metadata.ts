import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pullRequestStatusSchema, type PullRequestStatus } from "./pull-request-status.js";

export type PullRequestStatusChangedEventMetadata = {
  /** The changed status of the pull request. */
  pullRequestStatus?: PullRequestStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pullRequestStatusChangedEventMetadataSchema: Schema<PullRequestStatusChangedEventMetadata> =
  s.object<PullRequestStatusChangedEventMetadata>(
    {
      pullRequestStatus: s.optional(s.lazy(() => pullRequestStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
