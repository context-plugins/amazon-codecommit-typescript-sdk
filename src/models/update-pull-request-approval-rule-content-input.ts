import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdatePullRequestApprovalRuleContentInput = {
  /** The system-generated ID of the pull request. */
  pullRequestId: string;
  /** The name of the approval rule you want to update. */
  approvalRuleName: string;
  /**
   * The SHA-256 hash signature for the content of the approval rule. You can retrieve this
   * information by using GetPullRequest.
   */
  existingRuleContentSha256?: string;
  /**
   * The updated content for the approval rule. When you update the content of the approval rule,
   * you can specify approvers in an approval pool in one of two ways: CodeCommitApprovers: This
   * option only requires an Amazon Web Services account and a resource. It can be used for both IAM
   * users and federated access users whose name matches the provided resource name. This is a very
   * powerful option that offers a great deal of flexibility. For example, if you specify the Amazon
   * Web Services account 123456789012 and Mary_Major, all of the following are counted as approvals
   * coming from that user: An IAM us
   */
  newRuleContent: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePullRequestApprovalRuleContentInputSchema: Schema<UpdatePullRequestApprovalRuleContentInput> =
  s.object<UpdatePullRequestApprovalRuleContentInput>(
    {
      pullRequestId: s.string(),
      approvalRuleName: s.string(),
      existingRuleContentSha256: s.optional(s.string()),
      newRuleContent: s.string(),
    },
    { additionalProperties: s.json() },
  );
