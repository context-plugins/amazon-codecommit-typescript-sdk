import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { approvalStatusSchema, type ApprovalStatus } from "./approval-status.js";

export type ApprovalStateChangedEventMetadata = {
  /** The revision ID of the pull request when the approval state changed. */
  revisionId?: string;
  /** The approval status for the pull request. */
  approvalStatus?: ApprovalStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const approvalStateChangedEventMetadataSchema: Schema<ApprovalStateChangedEventMetadata> =
  s.object<ApprovalStateChangedEventMetadata>(
    {
      revisionId: s.optional(s.string()),
      approvalStatus: s.optional(s.lazy(() => approvalStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
