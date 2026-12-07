import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCodeCommitOperationsApiSchema,
  type XAmzTargetAwsCodeCommitOperationsApi,
} from "../models/xamz-target-aws-code-commit-operations-api.js";
import {
  xAmzTargetCreatePullRequestApprovalRuleSchema,
  type XAmzTargetCreatePullRequestApprovalRule,
} from "../models/xamz-target-create-pull-request-approval-rule.js";
import {
  xAmzTargetCreateUnreferencedMergeCommitSchema,
  type XAmzTargetCreateUnreferencedMergeCommit,
} from "../models/xamz-target-create-unreferenced-merge-commit.js";
import {
  xAmzTargetDeleteCommentContentSchema,
  type XAmzTargetDeleteCommentContent,
} from "../models/xamz-target-delete-comment-content.js";
import {
  xAmzTargetDeletePullRequestApprovalRuleSchema,
  type XAmzTargetDeletePullRequestApprovalRule,
} from "../models/xamz-target-delete-pull-request-approval-rule.js";
import {
  xAmzTargetDescribePullRequestEventsSchema,
  type XAmzTargetDescribePullRequestEvents,
} from "../models/xamz-target-describe-pull-request-events.js";
import {
  xAmzTargetGetBlobDifferencesSchema,
  type XAmzTargetGetBlobDifferences,
} from "../models/xamz-target-get-blob-differences.js";
import { xAmzTargetGetBlobSchema, type XAmzTargetGetBlob } from "../models/xamz-target-get-blob.js";
import {
  xAmzTargetGetCommentReactionsSchema,
  type XAmzTargetGetCommentReactions,
} from "../models/xamz-target-get-comment-reactions.js";
import {
  xAmzTargetGetDifferencesSchema,
  type XAmzTargetGetDifferences,
} from "../models/xamz-target-get-differences.js";
import { xAmzTargetGetFolderSchema, type XAmzTargetGetFolder } from "../models/xamz-target-get-folder.js";
import {
  xAmzTargetGetMergeCommitSchema,
  type XAmzTargetGetMergeCommit,
} from "../models/xamz-target-get-merge-commit.js";
import {
  xAmzTargetGetMergeOptionsSchema,
  type XAmzTargetGetMergeOptions,
} from "../models/xamz-target-get-merge-options.js";
import {
  xAmzTargetGetPullRequestApprovalStatesSchema,
  type XAmzTargetGetPullRequestApprovalStates,
} from "../models/xamz-target-get-pull-request-approval-states.js";
import {
  xAmzTargetGetPullRequestOverrideStateSchema,
  type XAmzTargetGetPullRequestOverrideState,
} from "../models/xamz-target-get-pull-request-override-state.js";
import {
  xAmzTargetListAssociatedApprovalRuleTemplatesForRepositorySchema,
  type XAmzTargetListAssociatedApprovalRuleTemplatesForRepository,
} from "../models/xamz-target-list-associated-approval-rule-templates-for-repository.js";
import {
  xAmzTargetListBranchesSchema,
  type XAmzTargetListBranches,
} from "../models/xamz-target-list-branches.js";
import {
  xAmzTargetListFileCommitHistorySchema,
  type XAmzTargetListFileCommitHistory,
} from "../models/xamz-target-list-file-commit-history.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetMergeBranchesByFastForwardSchema,
  type XAmzTargetMergeBranchesByFastForward,
} from "../models/xamz-target-merge-branches-by-fast-forward.js";
import {
  xAmzTargetMergeBranchesBySquashSchema,
  type XAmzTargetMergeBranchesBySquash,
} from "../models/xamz-target-merge-branches-by-squash.js";
import {
  xAmzTargetMergeBranchesByThreeWaySchema,
  type XAmzTargetMergeBranchesByThreeWay,
} from "../models/xamz-target-merge-branches-by-three-way.js";
import {
  xAmzTargetMergePullRequestByFastForwardSchema,
  type XAmzTargetMergePullRequestByFastForward,
} from "../models/xamz-target-merge-pull-request-by-fast-forward.js";
import {
  xAmzTargetMergePullRequestBySquashSchema,
  type XAmzTargetMergePullRequestBySquash,
} from "../models/xamz-target-merge-pull-request-by-squash.js";
import {
  xAmzTargetMergePullRequestByThreeWaySchema,
  type XAmzTargetMergePullRequestByThreeWay,
} from "../models/xamz-target-merge-pull-request-by-three-way.js";
import {
  xAmzTargetOverridePullRequestApprovalRulesSchema,
  type XAmzTargetOverridePullRequestApprovalRules,
} from "../models/xamz-target-override-pull-request-approval-rules.js";
import {
  xAmzTargetPostCommentForComparedCommitSchema,
  type XAmzTargetPostCommentForComparedCommit,
} from "../models/xamz-target-post-comment-for-compared-commit.js";
import {
  xAmzTargetPostCommentForPullRequestSchema,
  type XAmzTargetPostCommentForPullRequest,
} from "../models/xamz-target-post-comment-for-pull-request.js";
import {
  xAmzTargetPostCommentReplySchema,
  type XAmzTargetPostCommentReply,
} from "../models/xamz-target-post-comment-reply.js";
import {
  xAmzTargetPutCommentReactionSchema,
  type XAmzTargetPutCommentReaction,
} from "../models/xamz-target-put-comment-reaction.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateApprovalRuleTemplateContentSchema,
  type XAmzTargetUpdateApprovalRuleTemplateContent,
} from "../models/xamz-target-update-approval-rule-template-content.js";
import {
  xAmzTargetUpdateApprovalRuleTemplateDescriptionSchema,
  type XAmzTargetUpdateApprovalRuleTemplateDescription,
} from "../models/xamz-target-update-approval-rule-template-description.js";
import {
  xAmzTargetUpdateApprovalRuleTemplateNameSchema,
  type XAmzTargetUpdateApprovalRuleTemplateName,
} from "../models/xamz-target-update-approval-rule-template-name.js";
import {
  xAmzTargetUpdateDefaultBranchSchema,
  type XAmzTargetUpdateDefaultBranch,
} from "../models/xamz-target-update-default-branch.js";
import {
  xAmzTargetUpdatePullRequestApprovalRuleContentSchema,
  type XAmzTargetUpdatePullRequestApprovalRuleContent,
} from "../models/xamz-target-update-pull-request-approval-rule-content.js";
import {
  xAmzTargetUpdatePullRequestApprovalStateSchema,
  type XAmzTargetUpdatePullRequestApprovalState,
} from "../models/xamz-target-update-pull-request-approval-state.js";
import {
  xAmzTargetUpdatePullRequestDescriptionSchema,
  type XAmzTargetUpdatePullRequestDescription,
} from "../models/xamz-target-update-pull-request-description.js";
import {
  xAmzTargetUpdatePullRequestStatusSchema,
  type XAmzTargetUpdatePullRequestStatus,
} from "../models/xamz-target-update-pull-request-status.js";
import {
  xAmzTargetUpdatePullRequestTitleSchema,
  type XAmzTargetUpdatePullRequestTitle,
} from "../models/xamz-target-update-pull-request-title.js";
import {
  xAmzTargetUpdateRepositoryDescriptionSchema,
  type XAmzTargetUpdateRepositoryDescription,
} from "../models/xamz-target-update-repository-description.js";
import {
  xAmzTargetUpdateRepositoryEncryptionKeySchema,
  type XAmzTargetUpdateRepositoryEncryptionKey,
} from "../models/xamz-target-update-repository-encryption-key.js";
import {
  xAmzTargetUpdateRepositoryNameSchema,
  type XAmzTargetUpdateRepositoryName,
} from "../models/xamz-target-update-repository-name.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Pull Request Approval Rule
   *
   * @remarks
   * Creates an approval rule for a pull request.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreatePullRequestApprovalRuleError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPullRequestApprovalRule(
    request: Operations.CreatePullRequestApprovalRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CreatePullRequestApprovalRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreatePullRequestApprovalRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreatePullRequestApprovalRuleSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CreatePullRequestApprovalRuleError,
      },
      options,
    );
  }

  /**
   * Create Unreferenced Merge Commit
   *
   * @remarks
   * Creates an unreferenced commit that represents the result of merging two branches using a
   * specified merge strategy. This can help you determine the outcome of a potential merge. This
   * API cannot be used with the fast-forward merge strategy because that strategy does not create a
   * merge commit. This unreferenced merge commit can only be accessed using the GetCommit API or
   * through git commands such as git fetch. To retrieve this commit, you must specify its commit ID
   * or otherwise reference it.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateUnreferencedMergeCommitError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createUnreferencedMergeCommit(
    request: Operations.CreateUnreferencedMergeCommitRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CreateUnreferencedMergeCommitError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateUnreferencedMergeCommit"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateUnreferencedMergeCommitSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CreateUnreferencedMergeCommitError,
      },
      options,
    );
  }

  /**
   * Delete Comment Content
   *
   * @remarks
   * Deletes the content of a comment made on a change, file, or commit in a repository.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteCommentContentError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCommentContent(
    request: Operations.DeleteCommentContentRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeleteCommentContentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteCommentContent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteCommentContentSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeleteCommentContentError,
      },
      options,
    );
  }

  /**
   * Delete Pull Request Approval Rule
   *
   * @remarks
   * Deletes an approval rule from a specified pull request. Approval rules can be deleted from a
   * pull request only if the pull request is open, and if the approval rule was created
   * specifically for a pull request and not generated from an approval rule template associated
   * with the repository where the pull request was created. You cannot delete an approval rule from
   * a merged or closed pull request.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeletePullRequestApprovalRuleError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePullRequestApprovalRule(
    request: Operations.DeletePullRequestApprovalRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeletePullRequestApprovalRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeletePullRequestApprovalRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeletePullRequestApprovalRuleSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeletePullRequestApprovalRuleError,
      },
      options,
    );
  }

  /**
   * Describe Pull Request Events
   *
   * @remarks
   * Returns information about one or more pull request events.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribePullRequestEventsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describePullRequestEvents(
    request: Operations.DescribePullRequestEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribePullRequestEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribePullRequestEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribePullRequestEventsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribePullRequestEventsError,
      },
      options,
    );
  }

  /**
   * Evaluate Pull Request Approval Rules
   *
   * @remarks
   * Evaluates whether a pull request has met all the conditions specified in its associated
   * approval rules.
   *
   * @returns Success
   *
   * @throws {@link Operations.EvaluatePullRequestApprovalRulesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  evaluatePullRequestApprovalRules(
    request: Operations.EvaluatePullRequestApprovalRulesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.EvaluatePullRequestApprovalRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#EvaluatePullRequestApprovalRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCodeCommitOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.EvaluatePullRequestApprovalRulesError,
      },
      options,
    );
  }

  /**
   * Get Blob
   *
   * @remarks
   * Returns the base-64 encoded content of an individual blob in a repository.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetBlobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getBlob(
    request: Operations.GetBlobRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetBlobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetBlob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetBlobSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetBlobError,
      },
      options,
    );
  }

  /**
   * Get Blob Differences
   *
   * @remarks
   * Returns a structured, line-level diff between two blob versions in a repository. The diff is
   * returned as an ordered list of hunks, where each hunk represents a contiguous run of changed
   * lines together with any surrounding unchanged context lines. Results are paginated. Use
   * MaxResults and NextToken to retrieve additional pages. For the typical usage workflow, see
   * GetDifferences.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetBlobDifferencesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getBlobDifferences(
    request: Operations.GetBlobDifferencesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetBlobDifferencesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetBlobDifferences"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetBlobDifferencesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetBlobDifferencesError,
      },
      options,
    );
  }

  /**
   * Get Comment Reactions
   *
   * @remarks
   * Returns information about reactions to a specified comment ID. Reactions from users who have
   * been deleted will not be included in the count.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCommentReactionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCommentReactions(
    request: Operations.GetCommentReactionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetCommentReactionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCommentReactions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetCommentReactionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetCommentReactionsError,
      },
      options,
    );
  }

  /**
   * Get Differences
   *
   * @remarks
   * Returns information about the differences in a valid commit specifier (such as a branch, tag,
   * HEAD, commit ID, or other fully qualified reference). Results can be limited to a specified
   * path. For line-level diff details, pass the beforeBlob.blobId and afterBlob.blobId values from
   * a Difference object to GetBlobDifferences.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetDifferencesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDifferences(
    request: Operations.GetDifferencesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetDifferencesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDifferences"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDifferencesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetDifferencesError,
      },
      options,
    );
  }

  /**
   * Get Folder
   *
   * @remarks
   * Returns the contents of a specified folder in a repository.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetFolderError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getFolder(
    request: Operations.GetFolderRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetFolderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetFolder"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetFolderSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetFolderError,
      },
      options,
    );
  }

  /**
   * Get Merge Commit
   *
   * @remarks
   * Returns information about a specified merge commit.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetMergeCommitError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMergeCommit(
    request: Operations.GetMergeCommitRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetMergeCommitError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetMergeCommit"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetMergeCommitSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetMergeCommitError,
      },
      options,
    );
  }

  /**
   * Get Merge Options
   *
   * @remarks
   * Returns information about the merge options available for merging two specified branches. For
   * details about why a merge option is not available, use GetMergeConflicts or
   * DescribeMergeConflicts.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetMergeOptionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMergeOptions(
    request: Operations.GetMergeOptionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetMergeOptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetMergeOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetMergeOptionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetMergeOptionsError,
      },
      options,
    );
  }

  /**
   * Get Pull Request Approval States
   *
   * @remarks
   * Gets information about the approval states for a specified pull request. Approval states only
   * apply to pull requests that have one or more approval rules applied to them.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPullRequestApprovalStatesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPullRequestApprovalStates(
    request: Operations.GetPullRequestApprovalStatesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetPullRequestApprovalStatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetPullRequestApprovalStates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetPullRequestApprovalStatesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetPullRequestApprovalStatesError,
      },
      options,
    );
  }

  /**
   * Get Pull Request Override State
   *
   * @remarks
   * Returns information about whether approval rules have been set aside (overridden) for a pull
   * request, and if so, the Amazon Resource Name (ARN) of the user or identity that overrode the
   * rules and their requirements for the pull request.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPullRequestOverrideStateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPullRequestOverrideState(
    request: Operations.GetPullRequestOverrideStateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetPullRequestOverrideStateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetPullRequestOverrideState"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetPullRequestOverrideStateSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetPullRequestOverrideStateError,
      },
      options,
    );
  }

  /**
   * List Associated Approval Rule Templates For Repository
   *
   * @remarks
   * Lists all approval rule templates that are associated with a specified repository.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAssociatedApprovalRuleTemplatesForRepositoryError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssociatedApprovalRuleTemplatesForRepository(
    request: Operations.ListAssociatedApprovalRuleTemplatesForRepositoryRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListAssociatedApprovalRuleTemplatesForRepositoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAssociatedApprovalRuleTemplatesForRepository"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListAssociatedApprovalRuleTemplatesForRepositorySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListAssociatedApprovalRuleTemplatesForRepositoryError,
      },
      options,
    );
  }

  /**
   * List Branches
   *
   * @remarks
   * Gets information about one or more branches in a repository.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListBranchesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listBranches(
    request: Operations.ListBranchesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListBranchesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListBranches"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListBranchesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListBranchesError,
      },
      options,
    );
  }

  /**
   * List File Commit History
   *
   * @remarks
   * Retrieves a list of commits and changes to a specified file.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListFileCommitHistoryError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFileCommitHistory(
    request: Operations.ListFileCommitHistoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListFileCommitHistoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListFileCommitHistory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListFileCommitHistorySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListFileCommitHistoryError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Gets information about Amazon Web Servicestags for a specified Amazon Resource Name (ARN) in
   * CodeCommit. For a list of valid resources in CodeCommit, see CodeCommit Resources and
   * Operations in the CodeCommit User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource(
    request: Operations.ListTagsForResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * Merge Branches By Fast Forward
   *
   * @remarks
   * Merges two branches using the fast-forward merge strategy.
   *
   * @returns Success
   *
   * @throws {@link Operations.MergeBranchesByFastForwardError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  mergeBranchesByFastForward(
    request: Operations.MergeBranchesByFastForwardRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.MergeBranchesByFastForwardError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#MergeBranchesByFastForward"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetMergeBranchesByFastForwardSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.MergeBranchesByFastForwardError,
      },
      options,
    );
  }

  /**
   * Merge Branches By Squash
   *
   * @remarks
   * Merges two branches using the squash merge strategy.
   *
   * @returns Success
   *
   * @throws {@link Operations.MergeBranchesBySquashError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  mergeBranchesBySquash(
    request: Operations.MergeBranchesBySquashRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.MergeBranchesBySquashError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#MergeBranchesBySquash"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetMergeBranchesBySquashSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.MergeBranchesBySquashError,
      },
      options,
    );
  }

  /**
   * Merge Branches By Three Way
   *
   * @remarks
   * Merges two specified branches using the three-way merge strategy.
   *
   * @returns Success
   *
   * @throws {@link Operations.MergeBranchesByThreeWayError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  mergeBranchesByThreeWay(
    request: Operations.MergeBranchesByThreeWayRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.MergeBranchesByThreeWayError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#MergeBranchesByThreeWay"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetMergeBranchesByThreeWaySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.MergeBranchesByThreeWayError,
      },
      options,
    );
  }

  /**
   * Merge Pull Request By Fast Forward
   *
   * @remarks
   * Attempts to merge the source commit of a pull request into the specified destination branch for
   * that pull request at the specified commit using the fast-forward merge strategy. If the merge
   * is successful, it closes the pull request.
   *
   * @returns Success
   *
   * @throws {@link Operations.MergePullRequestByFastForwardError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  mergePullRequestByFastForward(
    request: Operations.MergePullRequestByFastForwardRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.MergePullRequestByFastForwardError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#MergePullRequestByFastForward"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetMergePullRequestByFastForwardSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.MergePullRequestByFastForwardError,
      },
      options,
    );
  }

  /**
   * Merge Pull Request By Squash
   *
   * @remarks
   * Attempts to merge the source commit of a pull request into the specified destination branch for
   * that pull request at the specified commit using the squash merge strategy. If the merge is
   * successful, it closes the pull request.
   *
   * @returns Success
   *
   * @throws {@link Operations.MergePullRequestBySquashError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  mergePullRequestBySquash(
    request: Operations.MergePullRequestBySquashRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.MergePullRequestBySquashError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#MergePullRequestBySquash"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetMergePullRequestBySquashSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.MergePullRequestBySquashError,
      },
      options,
    );
  }

  /**
   * Merge Pull Request By Three Way
   *
   * @remarks
   * Attempts to merge the source commit of a pull request into the specified destination branch for
   * that pull request at the specified commit using the three-way merge strategy. If the merge is
   * successful, it closes the pull request.
   *
   * @returns Success
   *
   * @throws {@link Operations.MergePullRequestByThreeWayError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  mergePullRequestByThreeWay(
    request: Operations.MergePullRequestByThreeWayRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.MergePullRequestByThreeWayError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#MergePullRequestByThreeWay"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetMergePullRequestByThreeWaySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.MergePullRequestByThreeWayError,
      },
      options,
    );
  }

  /**
   * Override Pull Request Approval Rules
   *
   * @remarks
   * Sets aside (overrides) all approval rule requirements for a specified pull request.
   *
   * @returns Success
   *
   * @throws {@link Operations.OverridePullRequestApprovalRulesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  overridePullRequestApprovalRules(
    request: Operations.OverridePullRequestApprovalRulesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.OverridePullRequestApprovalRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#OverridePullRequestApprovalRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetOverridePullRequestApprovalRulesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.OverridePullRequestApprovalRulesError,
      },
      options,
    );
  }

  /**
   * Post Comment For Compared Commit
   *
   * @remarks
   * Posts a comment on the comparison between two commits.
   *
   * @returns Success
   *
   * @throws {@link Operations.PostCommentForComparedCommitError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postCommentForComparedCommit(
    request: Operations.PostCommentForComparedCommitRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PostCommentForComparedCommitError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PostCommentForComparedCommit"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPostCommentForComparedCommitSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PostCommentForComparedCommitError,
      },
      options,
    );
  }

  /**
   * Post Comment For Pull Request
   *
   * @remarks
   * Posts a comment on a pull request.
   *
   * @returns Success
   *
   * @throws {@link Operations.PostCommentForPullRequestError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postCommentForPullRequest(
    request: Operations.PostCommentForPullRequestRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PostCommentForPullRequestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PostCommentForPullRequest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPostCommentForPullRequestSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PostCommentForPullRequestError,
      },
      options,
    );
  }

  /**
   * Post Comment Reply
   *
   * @remarks
   * Posts a comment in reply to an existing comment on a comparison between commits or a pull
   * request.
   *
   * @returns Success
   *
   * @throws {@link Operations.PostCommentReplyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postCommentReply(
    request: Operations.PostCommentReplyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PostCommentReplyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PostCommentReply"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPostCommentReplySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PostCommentReplyError,
      },
      options,
    );
  }

  /**
   * Put Comment Reaction
   *
   * @remarks
   * Adds or updates a reaction to a specified comment for the user whose identity is used to make
   * the request. You can only add or update a reaction for yourself. You cannot add, modify, or
   * delete a reaction for another user.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutCommentReactionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putCommentReaction(
    request: Operations.PutCommentReactionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutCommentReactionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutCommentReaction"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutCommentReactionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutCommentReactionError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Adds or updates tags for a resource in CodeCommit. For a list of valid resources in CodeCommit,
   * see CodeCommit Resources and Operations in the CodeCommit User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource(
    request: Operations.TagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes tags for a resource in CodeCommit. For a list of valid resources in CodeCommit, see
   * CodeCommit Resources and Operations in the CodeCommit User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource(
    request: Operations.UntagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Update Approval Rule Template Content
   *
   * @remarks
   * Updates the content of an approval rule template. You can change the number of required
   * approvals, the membership of the approval rule, and whether an approval pool is defined.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateApprovalRuleTemplateContentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateApprovalRuleTemplateContent(
    request: Operations.UpdateApprovalRuleTemplateContentRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateApprovalRuleTemplateContentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateApprovalRuleTemplateContent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateApprovalRuleTemplateContentSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateApprovalRuleTemplateContentError,
      },
      options,
    );
  }

  /**
   * Update Approval Rule Template Description
   *
   * @remarks
   * Updates the description for a specified approval rule template.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateApprovalRuleTemplateDescriptionError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateApprovalRuleTemplateDescription(
    request: Operations.UpdateApprovalRuleTemplateDescriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateApprovalRuleTemplateDescriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateApprovalRuleTemplateDescription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateApprovalRuleTemplateDescriptionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateApprovalRuleTemplateDescriptionError,
      },
      options,
    );
  }

  /**
   * Update Approval Rule Template Name
   *
   * @remarks
   * Updates the name of a specified approval rule template.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateApprovalRuleTemplateNameError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateApprovalRuleTemplateName(
    request: Operations.UpdateApprovalRuleTemplateNameRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateApprovalRuleTemplateNameError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateApprovalRuleTemplateName"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateApprovalRuleTemplateNameSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateApprovalRuleTemplateNameError,
      },
      options,
    );
  }

  /**
   * Update Default Branch
   *
   * @remarks
   * Sets or changes the default branch name for the specified repository. If you use this operation
   * to change the default branch name to the current default branch name, a success message is
   * returned even though the default branch did not change.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateDefaultBranchError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDefaultBranch(
    request: Operations.UpdateDefaultBranchRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateDefaultBranchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateDefaultBranch"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateDefaultBranchSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateDefaultBranchError,
      },
      options,
    );
  }

  /**
   * Update Pull Request Approval Rule Content
   *
   * @remarks
   * Updates the structure of an approval rule created specifically for a pull request. For example,
   * you can change the number of required approvers and the approval pool for approvers.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdatePullRequestApprovalRuleContentError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updatePullRequestApprovalRuleContent(
    request: Operations.UpdatePullRequestApprovalRuleContentRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdatePullRequestApprovalRuleContentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdatePullRequestApprovalRuleContent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdatePullRequestApprovalRuleContentSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdatePullRequestApprovalRuleContentError,
      },
      options,
    );
  }

  /**
   * Update Pull Request Approval State
   *
   * @remarks
   * Updates the state of a user's approval on a pull request. The user is derived from the
   * signed-in account when the request is made.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdatePullRequestApprovalStateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updatePullRequestApprovalState(
    request: Operations.UpdatePullRequestApprovalStateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdatePullRequestApprovalStateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdatePullRequestApprovalState"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdatePullRequestApprovalStateSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdatePullRequestApprovalStateError,
      },
      options,
    );
  }

  /**
   * Update Pull Request Description
   *
   * @remarks
   * Replaces the contents of the description of a pull request.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdatePullRequestDescriptionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updatePullRequestDescription(
    request: Operations.UpdatePullRequestDescriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdatePullRequestDescriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdatePullRequestDescription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdatePullRequestDescriptionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdatePullRequestDescriptionError,
      },
      options,
    );
  }

  /**
   * Update Pull Request Status
   *
   * @remarks
   * Updates the status of a pull request.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdatePullRequestStatusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updatePullRequestStatus(
    request: Operations.UpdatePullRequestStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdatePullRequestStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdatePullRequestStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdatePullRequestStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdatePullRequestStatusError,
      },
      options,
    );
  }

  /**
   * Update Pull Request Title
   *
   * @remarks
   * Replaces the title of a pull request.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdatePullRequestTitleError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updatePullRequestTitle(
    request: Operations.UpdatePullRequestTitleRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdatePullRequestTitleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdatePullRequestTitle"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdatePullRequestTitleSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdatePullRequestTitleError,
      },
      options,
    );
  }

  /**
   * Update Repository Description
   *
   * @remarks
   * Sets or changes the comment or description for a repository. The description field for a
   * repository accepts all HTML characters and all valid Unicode characters. Applications that do
   * not HTML-encode the description and display it in a webpage can expose users to potentially
   * malicious code. Make sure that you HTML-encode the description field in any application that
   * uses this API to display the repository description on a webpage.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateRepositoryDescriptionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateRepositoryDescription(
    request: Operations.UpdateRepositoryDescriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateRepositoryDescriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateRepositoryDescription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateRepositoryDescriptionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateRepositoryDescriptionError,
      },
      options,
    );
  }

  /**
   * Update Repository Encryption Key
   *
   * @remarks
   * Updates the Key Management Service encryption key used to encrypt and decrypt a CodeCommit
   * repository.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateRepositoryEncryptionKeyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateRepositoryEncryptionKey(
    request: Operations.UpdateRepositoryEncryptionKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateRepositoryEncryptionKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateRepositoryEncryptionKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateRepositoryEncryptionKeySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateRepositoryEncryptionKeyError,
      },
      options,
    );
  }

  /**
   * Update Repository Name
   *
   * @remarks
   * Renames a repository. The repository name must be unique across the calling Amazon Web Services
   * account. Repository names are limited to 100 alphanumeric, dash, and underscore characters, and
   * cannot include certain characters. The suffix .git is prohibited. For more information about
   * the limits on repository names, see Quotas in the CodeCommit User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateRepositoryNameError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateRepositoryName(
    request: Operations.UpdateRepositoryNameRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateRepositoryNameError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateRepositoryName"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateRepositoryNameSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateRepositoryNameError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type CreatePullRequestApprovalRuleRequest = {
    xAmzTarget: XAmzTargetCreatePullRequestApprovalRule;
  };

  export class CreatePullRequestApprovalRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreatePullRequestApprovalRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateUnreferencedMergeCommitRequest = {
    xAmzTarget: XAmzTargetCreateUnreferencedMergeCommit;
  };

  export class CreateUnreferencedMergeCommitError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateUnreferencedMergeCommitError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteCommentContentRequest = {
    xAmzTarget: XAmzTargetDeleteCommentContent;
  };

  export class DeleteCommentContentError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCommentContentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeletePullRequestApprovalRuleRequest = {
    xAmzTarget: XAmzTargetDeletePullRequestApprovalRule;
  };

  export class DeletePullRequestApprovalRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeletePullRequestApprovalRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribePullRequestEventsRequest = {
    xAmzTarget: XAmzTargetDescribePullRequestEvents;
  };

  export class DescribePullRequestEventsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribePullRequestEventsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type EvaluatePullRequestApprovalRulesRequest = {
    xAmzTarget: XAmzTargetAwsCodeCommitOperationsApi;
  };

  export class EvaluatePullRequestApprovalRulesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<EvaluatePullRequestApprovalRulesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetBlobRequest = {
    xAmzTarget: XAmzTargetGetBlob;
  };

  export class GetBlobError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetBlobError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetBlobDifferencesRequest = {
    xAmzTarget: XAmzTargetGetBlobDifferences;
  };

  export class GetBlobDifferencesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetBlobDifferencesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetCommentReactionsRequest = {
    xAmzTarget: XAmzTargetGetCommentReactions;
  };

  export class GetCommentReactionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetCommentReactionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetDifferencesRequest = {
    xAmzTarget: XAmzTargetGetDifferences;
  };

  export class GetDifferencesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetDifferencesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetFolderRequest = {
    xAmzTarget: XAmzTargetGetFolder;
  };

  export class GetFolderError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetFolderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetMergeCommitRequest = {
    xAmzTarget: XAmzTargetGetMergeCommit;
  };

  export class GetMergeCommitError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetMergeCommitError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetMergeOptionsRequest = {
    xAmzTarget: XAmzTargetGetMergeOptions;
  };

  export class GetMergeOptionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetMergeOptionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetPullRequestApprovalStatesRequest = {
    xAmzTarget: XAmzTargetGetPullRequestApprovalStates;
  };

  export class GetPullRequestApprovalStatesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetPullRequestApprovalStatesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetPullRequestOverrideStateRequest = {
    xAmzTarget: XAmzTargetGetPullRequestOverrideState;
  };

  export class GetPullRequestOverrideStateError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetPullRequestOverrideStateError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListAssociatedApprovalRuleTemplatesForRepositoryRequest = {
    xAmzTarget: XAmzTargetListAssociatedApprovalRuleTemplatesForRepository;
  };

  export class ListAssociatedApprovalRuleTemplatesForRepositoryError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListAssociatedApprovalRuleTemplatesForRepositoryError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListBranchesRequest = {
    xAmzTarget: XAmzTargetListBranches;
  };

  export class ListBranchesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListBranchesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListFileCommitHistoryRequestParams = {
    xAmzTarget: XAmzTargetListFileCommitHistory;
  };

  export class ListFileCommitHistoryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListFileCommitHistoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequest = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type MergeBranchesByFastForwardRequest = {
    xAmzTarget: XAmzTargetMergeBranchesByFastForward;
  };

  export class MergeBranchesByFastForwardError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MergeBranchesByFastForwardError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MergeBranchesBySquashRequest = {
    xAmzTarget: XAmzTargetMergeBranchesBySquash;
  };

  export class MergeBranchesBySquashError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MergeBranchesBySquashError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MergeBranchesByThreeWayRequest = {
    xAmzTarget: XAmzTargetMergeBranchesByThreeWay;
  };

  export class MergeBranchesByThreeWayError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MergeBranchesByThreeWayError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MergePullRequestByFastForwardRequest = {
    xAmzTarget: XAmzTargetMergePullRequestByFastForward;
  };

  export class MergePullRequestByFastForwardError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MergePullRequestByFastForwardError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MergePullRequestBySquashRequest = {
    xAmzTarget: XAmzTargetMergePullRequestBySquash;
  };

  export class MergePullRequestBySquashError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MergePullRequestBySquashError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MergePullRequestByThreeWayRequest = {
    xAmzTarget: XAmzTargetMergePullRequestByThreeWay;
  };

  export class MergePullRequestByThreeWayError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MergePullRequestByThreeWayError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OverridePullRequestApprovalRulesRequest = {
    xAmzTarget: XAmzTargetOverridePullRequestApprovalRules;
  };

  export class OverridePullRequestApprovalRulesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<OverridePullRequestApprovalRulesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PostCommentForComparedCommitRequest = {
    xAmzTarget: XAmzTargetPostCommentForComparedCommit;
  };

  export class PostCommentForComparedCommitError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PostCommentForComparedCommitError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PostCommentForPullRequestRequest = {
    xAmzTarget: XAmzTargetPostCommentForPullRequest;
  };

  export class PostCommentForPullRequestError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PostCommentForPullRequestError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PostCommentReplyRequest = {
    xAmzTarget: XAmzTargetPostCommentReply;
  };

  export class PostCommentReplyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PostCommentReplyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutCommentReactionRequest = {
    xAmzTarget: XAmzTargetPutCommentReaction;
  };

  export class PutCommentReactionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutCommentReactionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequest = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequest = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateApprovalRuleTemplateContentRequest = {
    xAmzTarget: XAmzTargetUpdateApprovalRuleTemplateContent;
  };

  export class UpdateApprovalRuleTemplateContentError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateApprovalRuleTemplateContentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateApprovalRuleTemplateDescriptionRequest = {
    xAmzTarget: XAmzTargetUpdateApprovalRuleTemplateDescription;
  };

  export class UpdateApprovalRuleTemplateDescriptionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateApprovalRuleTemplateDescriptionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateApprovalRuleTemplateNameRequest = {
    xAmzTarget: XAmzTargetUpdateApprovalRuleTemplateName;
  };

  export class UpdateApprovalRuleTemplateNameError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateApprovalRuleTemplateNameError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDefaultBranchRequest = {
    xAmzTarget: XAmzTargetUpdateDefaultBranch;
  };

  export class UpdateDefaultBranchError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDefaultBranchError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdatePullRequestApprovalRuleContentRequest = {
    xAmzTarget: XAmzTargetUpdatePullRequestApprovalRuleContent;
  };

  export class UpdatePullRequestApprovalRuleContentError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePullRequestApprovalRuleContentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdatePullRequestApprovalStateRequest = {
    xAmzTarget: XAmzTargetUpdatePullRequestApprovalState;
  };

  export class UpdatePullRequestApprovalStateError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePullRequestApprovalStateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdatePullRequestDescriptionRequest = {
    xAmzTarget: XAmzTargetUpdatePullRequestDescription;
  };

  export class UpdatePullRequestDescriptionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePullRequestDescriptionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdatePullRequestStatusRequest = {
    xAmzTarget: XAmzTargetUpdatePullRequestStatus;
  };

  export class UpdatePullRequestStatusError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePullRequestStatusError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdatePullRequestTitleRequest = {
    xAmzTarget: XAmzTargetUpdatePullRequestTitle;
  };

  export class UpdatePullRequestTitleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePullRequestTitleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateRepositoryDescriptionRequest = {
    xAmzTarget: XAmzTargetUpdateRepositoryDescription;
  };

  export class UpdateRepositoryDescriptionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRepositoryDescriptionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateRepositoryEncryptionKeyRequest = {
    xAmzTarget: XAmzTargetUpdateRepositoryEncryptionKey;
  };

  export class UpdateRepositoryEncryptionKeyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRepositoryEncryptionKeyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateRepositoryNameRequest = {
    xAmzTarget: XAmzTargetUpdateRepositoryName;
  };

  export class UpdateRepositoryNameError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRepositoryNameError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
