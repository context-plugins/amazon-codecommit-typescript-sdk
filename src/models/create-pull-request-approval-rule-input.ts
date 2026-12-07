import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePullRequestApprovalRuleInput = {
  /** The system-generated ID of the pull request for which you want to create the approval rule. */
  pullRequestId: string;
  /** The name for the approval rule. */
  approvalRuleName: string;
  /**
   * The content of the approval rule, including the number of approvals needed and the structure of
   * an approval pool defined for approvals, if any. For more information about approval pools, see
   * the CodeCommit User Guide. When you create the content of the approval rule, you can specify
   * approvers in an approval pool in one of two ways: CodeCommitApprovers: This option only
   * requires an Amazon Web Services account and a resource. It can be used for both IAM users and
   * federated access users whose name matches the provided resource name. This is a very powerful
   * option that offers a great deal of flexi
   */
  approvalRuleContent: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPullRequestApprovalRuleInputSchema: Schema<CreatePullRequestApprovalRuleInput> =
  s.object<CreatePullRequestApprovalRuleInput>(
    {
      pullRequestId: s.string(),
      approvalRuleName: s.string(),
      approvalRuleContent: s.string(),
    },
    { additionalProperties: s.json() },
  );
