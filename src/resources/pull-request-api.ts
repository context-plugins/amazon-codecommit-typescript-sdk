import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCodeCommitPullRequestApiSchema,
  type XAmzTargetAwsCodeCommitPullRequestApi,
} from "../models/xamz-target-aws-code-commit-pull-request-api.js";
import {
  xAmzTargetGetPullRequestSchema,
  type XAmzTargetGetPullRequest,
} from "../models/xamz-target-get-pull-request.js";
import {
  xAmzTargetListPullRequestsSchema,
  type XAmzTargetListPullRequests,
} from "../models/xamz-target-list-pull-requests.js";
import type { Servers } from "../servers.js";

export class PullRequestApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Pull Request
   *
   * @remarks
   * Creates a pull request in the specified repository.
   *
   * @returns Success
   *
   * @throws {@link PullRequestApi.CreatePullRequestError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPullRequest(
    request: PullRequestApi.CreatePullRequestRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, PullRequestApi.CreatePullRequestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreatePullRequest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCodeCommitPullRequestApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PullRequestApi.CreatePullRequestError,
      },
      options,
    );
  }

  /**
   * Get Pull Request
   *
   * @remarks
   * Gets information about a pull request in a specified repository.
   *
   * @returns Success
   *
   * @throws {@link PullRequestApi.GetPullRequestError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPullRequest(
    request: PullRequestApi.GetPullRequestRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, PullRequestApi.GetPullRequestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetPullRequest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetPullRequestSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PullRequestApi.GetPullRequestError,
      },
      options,
    );
  }

  /**
   * List Pull Requests
   *
   * @remarks
   * Returns a list of pull requests for a specified repository. The return list can be refined by
   * pull request status or pull request author ARN.
   *
   * @returns Success
   *
   * @throws {@link PullRequestApi.ListPullRequestsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPullRequests(
    request: PullRequestApi.ListPullRequestsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, PullRequestApi.ListPullRequestsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListPullRequests"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListPullRequestsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PullRequestApi.ListPullRequestsError,
      },
      options,
    );
  }
}

export namespace PullRequestApi {
  export type CreatePullRequestRequest = {
    xAmzTarget: XAmzTargetAwsCodeCommitPullRequestApi;
  };

  export class CreatePullRequestError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreatePullRequestError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetPullRequestRequest = {
    xAmzTarget: XAmzTargetGetPullRequest;
  };

  export class GetPullRequestError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetPullRequestError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListPullRequestsRequest = {
    xAmzTarget: XAmzTargetListPullRequests;
  };

  export class ListPullRequestsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListPullRequestsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
