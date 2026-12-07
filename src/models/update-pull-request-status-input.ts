import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pullRequestStatusUpdatePullRequestStatusInputSchema,
  type PullRequestStatusUpdatePullRequestStatusInput,
} from "./pull-request-status-update-pull-request-status-input.js";

export type UpdatePullRequestStatusInput = {
  /** The system-generated ID of the pull request. To get this ID, use ListPullRequests. */
  pullRequestId: string;
  /**
   * The status of the pull request. The only valid operations are to update the status from OPEN to
   * OPEN, OPEN to CLOSED or from CLOSED to CLOSED.
   */
  pullRequestStatus: PullRequestStatusUpdatePullRequestStatusInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePullRequestStatusInputSchema: Schema<UpdatePullRequestStatusInput> =
  s.object<UpdatePullRequestStatusInput>(
    {
      pullRequestId: s.string(),
      pullRequestStatus: pullRequestStatusUpdatePullRequestStatusInputSchema,
    },
    { additionalProperties: s.json() },
  );
