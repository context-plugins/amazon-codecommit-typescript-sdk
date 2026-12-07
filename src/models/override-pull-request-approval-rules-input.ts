import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  overrideStatusOverridePullRequestApprovalRulesInputSchema,
  type OverrideStatusOverridePullRequestApprovalRulesInput,
} from "./override-status-override-pull-request-approval-rules-input.js";

export type OverridePullRequestApprovalRulesInput = {
  /**
   * The system-generated ID of the pull request for which you want to override all approval rule
   * requirements. To get this information, use GetPullRequest.
   */
  pullRequestId: string;
  /**
   * The system-generated ID of the most recent revision of the pull request. You cannot override
   * approval rules for anything but the most recent revision of a pull request. To get the revision
   * ID, use GetPullRequest.
   */
  revisionId: string;
  /**
   * Whether you want to set aside approval rule requirements for the pull request (OVERRIDE) or
   * revoke a previous override and apply approval rule requirements (REVOKE). REVOKE status is not
   * stored.
   */
  overrideStatus: OverrideStatusOverridePullRequestApprovalRulesInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const overridePullRequestApprovalRulesInputSchema: Schema<OverridePullRequestApprovalRulesInput> =
  s.object<OverridePullRequestApprovalRulesInput>(
    {
      pullRequestId: s.string(),
      revisionId: s.string(),
      overrideStatus: overrideStatusOverridePullRequestApprovalRulesInputSchema,
    },
    { additionalProperties: s.json() },
  );
