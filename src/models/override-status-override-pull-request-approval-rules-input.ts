import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether you want to set aside approval rule requirements for the pull request (OVERRIDE) or
 * revoke a previous override and apply approval rule requirements (REVOKE). REVOKE status is not
 * stored.
 */
export const OverrideStatusOverridePullRequestApprovalRulesInput = {
  Override: "OVERRIDE",
  Revoke: "REVOKE",
} as const;
export type OverrideStatusOverridePullRequestApprovalRulesInput =
  | (typeof OverrideStatusOverridePullRequestApprovalRulesInput)[keyof typeof OverrideStatusOverridePullRequestApprovalRulesInput]
  | (string & {});

export const overrideStatusOverridePullRequestApprovalRulesInputSchema: EnumSchema<OverrideStatusOverridePullRequestApprovalRulesInput> =
  s.enumOf<OverrideStatusOverridePullRequestApprovalRulesInput>(
    OverrideStatusOverridePullRequestApprovalRulesInput,
  );
