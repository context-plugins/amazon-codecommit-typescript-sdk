import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCodeCommitBranchApiSchema,
  type XAmzTargetAwsCodeCommitBranchApi,
} from "../models/xamz-target-aws-code-commit-branch-api.js";
import {
  xAmzTargetDeleteBranchSchema,
  type XAmzTargetDeleteBranch,
} from "../models/xamz-target-delete-branch.js";
import { xAmzTargetGetBranchSchema, type XAmzTargetGetBranch } from "../models/xamz-target-get-branch.js";
import type { Servers } from "../servers.js";

export class Branch {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Branch
   *
   * @remarks
   * Creates a branch in a repository and points the branch to a commit. Calling the create branch
   * operation does not set a repository's default branch. To do this, call the update default
   * branch operation.
   *
   * @returns Success
   *
   * @throws {@link Branch.CreateBranchError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createBranch(
    request: Branch.CreateBranchRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Branch.CreateBranchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateBranch"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAwsCodeCommitBranchApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Branch.CreateBranchError,
      },
      options,
    );
  }

  /**
   * Delete Branch
   *
   * @remarks
   * Deletes a branch from a repository, unless that branch is the default branch for the
   * repository.
   *
   * @returns Success
   *
   * @throws {@link Branch.DeleteBranchError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteBranch(
    request: Branch.DeleteBranchRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Branch.DeleteBranchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteBranch"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteBranchSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Branch.DeleteBranchError,
      },
      options,
    );
  }

  /**
   * Get Branch
   *
   * @remarks
   * Returns information about a repository branch, including its name and the last commit ID.
   *
   * @returns Success
   *
   * @throws {@link Branch.GetBranchError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getBranch(
    request: Branch.GetBranchRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Branch.GetBranchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetBranch"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetBranchSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Branch.GetBranchError,
      },
      options,
    );
  }
}

export namespace Branch {
  export type CreateBranchRequest = {
    xAmzTarget: XAmzTargetAwsCodeCommitBranchApi;
  };

  export class CreateBranchError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateBranchError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteBranchRequest = {
    xAmzTarget: XAmzTargetDeleteBranch;
  };

  export class DeleteBranchError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBranchError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetBranchRequest = {
    xAmzTarget: XAmzTargetGetBranch;
  };

  export class GetBranchError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetBranchError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
