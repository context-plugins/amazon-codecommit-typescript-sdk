import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  approvalRuleEventMetadataSchema,
  type ApprovalRuleEventMetadata,
} from "./approval-rule-event-metadata.js";
import {
  approvalRuleOverriddenEventMetadataSchema,
  type ApprovalRuleOverriddenEventMetadata,
} from "./approval-rule-overridden-event-metadata.js";
import {
  approvalStateChangedEventMetadataSchema,
  type ApprovalStateChangedEventMetadata,
} from "./approval-state-changed-event-metadata.js";
import {
  pullRequestCreatedEventMetadataSchema,
  type PullRequestCreatedEventMetadata,
} from "./pull-request-created-event-metadata.js";
import {
  pullRequestEventTypePullRequestEventSchema,
  type PullRequestEventTypePullRequestEvent,
} from "./pull-request-event-type-pull-request-event.js";
import {
  pullRequestMergedStateChangedEventMetadataSchema,
  type PullRequestMergedStateChangedEventMetadata,
} from "./pull-request-merged-state-changed-event-metadata.js";
import {
  pullRequestSourceReferenceUpdatedEventMetadataSchema,
  type PullRequestSourceReferenceUpdatedEventMetadata,
} from "./pull-request-source-reference-updated-event-metadata.js";
import {
  pullRequestStatusChangedEventMetadataSchema,
  type PullRequestStatusChangedEventMetadata,
} from "./pull-request-status-changed-event-metadata.js";

export type PullRequestEvent = {
  /** The system-generated ID of the pull request. */
  pullRequestId?: string;
  /** The day and time of the pull request event, in timestamp format. */
  eventDate?: Date;
  /**
   * The type of the pull request event (for example, a status change event
   * (PULL_REQUEST_STATUS_CHANGED) or update event (PULL_REQUEST_SOURCE_REFERENCE_UPDATED)).
   */
  pullRequestEventType?: PullRequestEventTypePullRequestEvent;
  /**
   * The Amazon Resource Name (ARN) of the user whose actions resulted in the event. Examples
   * include updating the pull request with more commits or changing the status of a pull request.
   */
  actorArn?: string;
  pullRequestCreatedEventMetadata?: PullRequestCreatedEventMetadata;
  pullRequestStatusChangedEventMetadata?: PullRequestStatusChangedEventMetadata;
  pullRequestSourceReferenceUpdatedEventMetadata?: PullRequestSourceReferenceUpdatedEventMetadata;
  pullRequestMergedStateChangedEventMetadata?: PullRequestMergedStateChangedEventMetadata;
  approvalRuleEventMetadata?: ApprovalRuleEventMetadata;
  approvalStateChangedEventMetadata?: ApprovalStateChangedEventMetadata;
  approvalRuleOverriddenEventMetadata?: ApprovalRuleOverriddenEventMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pullRequestEventSchema: Schema<PullRequestEvent> = s.object<PullRequestEvent>(
  {
    pullRequestId: s.optional(s.string()),
    eventDate: s.optional(s.dateTime()),
    pullRequestEventType: s.optional(s.lazy(() => pullRequestEventTypePullRequestEventSchema)),
    actorArn: s.optional(s.string()),
    pullRequestCreatedEventMetadata: s.optional(s.lazy(() => pullRequestCreatedEventMetadataSchema)),
    pullRequestStatusChangedEventMetadata: s.optional(
      s.lazy(() => pullRequestStatusChangedEventMetadataSchema),
    ),
    pullRequestSourceReferenceUpdatedEventMetadata: s.optional(
      s.lazy(() => pullRequestSourceReferenceUpdatedEventMetadataSchema),
    ),
    pullRequestMergedStateChangedEventMetadata: s.optional(
      s.lazy(() => pullRequestMergedStateChangedEventMetadataSchema),
    ),
    approvalRuleEventMetadata: s.optional(s.lazy(() => approvalRuleEventMetadataSchema)),
    approvalStateChangedEventMetadata: s.optional(s.lazy(() => approvalStateChangedEventMetadataSchema)),
    approvalRuleOverriddenEventMetadata: s.optional(s.lazy(() => approvalRuleOverriddenEventMetadataSchema)),
  },
  { additionalProperties: s.json() },
);
