import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCodeCommitCommentApiSchema,
  type XAmzTargetAwsCodeCommitCommentApi,
} from "../models/xamz-target-aws-code-commit-comment-api.js";
import {
  xAmzTargetGetCommentsForComparedCommitSchema,
  type XAmzTargetGetCommentsForComparedCommit,
} from "../models/xamz-target-get-comments-for-compared-commit.js";
import {
  xAmzTargetGetCommentsForPullRequestSchema,
  type XAmzTargetGetCommentsForPullRequest,
} from "../models/xamz-target-get-comments-for-pull-request.js";
import {
  xAmzTargetUpdateCommentSchema,
  type XAmzTargetUpdateComment,
} from "../models/xamz-target-update-comment.js";
import type { Servers } from "../servers.js";

export class CommentApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Comment
   *
   * @remarks
   * Returns the content of a comment made on a change, file, or commit in a repository. Reaction
   * counts might include numbers from user identities who were deleted after the reaction was made.
   * For a count of reactions from active identities, use GetCommentReactions.
   *
   * @returns Success
   *
   * @throws {@link CommentApi.GetCommentError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getComment(
    request: CommentApi.GetCommentRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, CommentApi.GetCommentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetComment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCodeCommitCommentApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CommentApi.GetCommentError,
      },
      options,
    );
  }

  /**
   * Get Comments For Compared Commit
   *
   * @remarks
   * Returns information about comments made on the comparison between two commits. Reaction counts
   * might include numbers from user identities who were deleted after the reaction was made. For a
   * count of reactions from active identities, use GetCommentReactions.
   *
   * @returns Success
   *
   * @throws {@link CommentApi.GetCommentsForComparedCommitError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCommentsForComparedCommit(
    request: CommentApi.GetCommentsForComparedCommitRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, CommentApi.GetCommentsForComparedCommitError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCommentsForComparedCommit"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetCommentsForComparedCommitSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CommentApi.GetCommentsForComparedCommitError,
      },
      options,
    );
  }

  /**
   * Get Comments For Pull Request
   *
   * @remarks
   * Returns comments made on a pull request. Reaction counts might include numbers from user
   * identities who were deleted after the reaction was made. For a count of reactions from active
   * identities, use GetCommentReactions.
   *
   * @returns Success
   *
   * @throws {@link CommentApi.GetCommentsForPullRequestError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCommentsForPullRequest(
    request: CommentApi.GetCommentsForPullRequestRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, CommentApi.GetCommentsForPullRequestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCommentsForPullRequest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetCommentsForPullRequestSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CommentApi.GetCommentsForPullRequestError,
      },
      options,
    );
  }

  /**
   * Update Comment
   *
   * @remarks
   * Replaces the contents of a comment.
   *
   * @returns Success
   *
   * @throws {@link CommentApi.UpdateCommentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateComment(
    request: CommentApi.UpdateCommentRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, CommentApi.UpdateCommentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateComment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateCommentSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CommentApi.UpdateCommentError,
      },
      options,
    );
  }
}

export namespace CommentApi {
  export type GetCommentRequest = {
    xAmzTarget: XAmzTargetAwsCodeCommitCommentApi;
  };

  export class GetCommentError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetCommentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetCommentsForComparedCommitRequest = {
    xAmzTarget: XAmzTargetGetCommentsForComparedCommit;
  };

  export class GetCommentsForComparedCommitError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetCommentsForComparedCommitError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetCommentsForPullRequestRequest = {
    xAmzTarget: XAmzTargetGetCommentsForPullRequest;
  };

  export class GetCommentsForPullRequestError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetCommentsForPullRequestError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateCommentRequest = {
    xAmzTarget: XAmzTargetUpdateComment;
  };

  export class UpdateCommentError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCommentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
