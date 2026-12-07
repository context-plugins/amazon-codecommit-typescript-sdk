import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { overrideStatusSchema, type OverrideStatus } from "./override-status.js";

export type ApprovalRuleOverriddenEventMetadata = {
  /** The revision ID of the pull request when the override event occurred. */
  revisionId?: string;
  /** The status of the override event. */
  overrideStatus?: OverrideStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const approvalRuleOverriddenEventMetadataSchema: Schema<ApprovalRuleOverriddenEventMetadata> =
  s.object<ApprovalRuleOverriddenEventMetadata>(
    {
      revisionId: s.optional(s.string()),
      overrideStatus: s.optional(s.lazy(() => overrideStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
