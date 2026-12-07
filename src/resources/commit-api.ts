import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCodeCommitCommitApiSchema,
  type XAmzTargetAwsCodeCommitCommitApi,
} from "../models/xamz-target-aws-code-commit-commit-api.js";
import {
  xAmzTargetCreateCommitSchema,
  type XAmzTargetCreateCommit,
} from "../models/xamz-target-create-commit.js";
import { xAmzTargetGetCommitSchema, type XAmzTargetGetCommit } from "../models/xamz-target-get-commit.js";
import type { Servers } from "../servers.js";

export class CommitApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Commits
   *
   * @remarks
   * Returns information about the contents of one or more commits in a repository.
   *
   * @returns Success
   *
   * @throws {@link CommitApi.BatchGetCommitsApiError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetCommits(
    request: CommitApi.BatchGetCommitsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, CommitApi.BatchGetCommitsApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchGetCommits"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAwsCodeCommitCommitApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CommitApi.BatchGetCommitsApiError,
      },
      options,
    );
  }

  /**
   * Create Commit
   *
   * @remarks
   * Creates a commit for a repository on the tip of a specified branch.
   *
   * @returns Success
   *
   * @throws {@link CommitApi.CreateCommitError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCommit(
    request: CommitApi.CreateCommitRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, CommitApi.CreateCommitError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateCommit"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateCommitSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CommitApi.CreateCommitError,
      },
      options,
    );
  }

  /**
   * Get Commit
   *
   * @remarks
   * Returns information about a commit, including commit message and committer information.
   *
   * @returns Success
   *
   * @throws {@link CommitApi.GetCommitError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCommit(
    request: CommitApi.GetCommitRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, CommitApi.GetCommitError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCommit"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetCommitSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CommitApi.GetCommitError,
      },
      options,
    );
  }
}

export namespace CommitApi {
  export type BatchGetCommitsRequest = {
    xAmzTarget: XAmzTargetAwsCodeCommitCommitApi;
  };

  export class BatchGetCommitsApiError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetCommitsApiError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateCommitRequest = {
    xAmzTarget: XAmzTargetCreateCommit;
  };

  export class CreateCommitError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateCommitError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetCommitRequest = {
    xAmzTarget: XAmzTargetGetCommit;
  };

  export class GetCommitError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetCommitError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
