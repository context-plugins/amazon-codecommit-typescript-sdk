import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCodeCommitMergeConflictApiSchema,
  type XAmzTargetAwsCodeCommitMergeConflictApi,
} from "../models/xamz-target-aws-code-commit-merge-conflict-api.js";
import {
  xAmzTargetDescribeMergeConflictsSchema,
  type XAmzTargetDescribeMergeConflicts,
} from "../models/xamz-target-describe-merge-conflicts.js";
import {
  xAmzTargetGetMergeConflictsSchema,
  type XAmzTargetGetMergeConflicts,
} from "../models/xamz-target-get-merge-conflicts.js";
import type { Servers } from "../servers.js";

export class MergeConflict {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Describe Merge Conflicts
   *
   * @remarks
   * Returns information about one or more merge conflicts in the attempted merge of two commit
   * specifiers using the squash or three-way merge strategy.
   *
   * @returns Success
   *
   * @throws {@link MergeConflict.BatchDescribeMergeConflictsApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDescribeMergeConflicts(
    request: MergeConflict.BatchDescribeMergeConflictsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MergeConflict.BatchDescribeMergeConflictsApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchDescribeMergeConflicts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCodeCommitMergeConflictApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MergeConflict.BatchDescribeMergeConflictsApiError,
      },
      options,
    );
  }

  /**
   * Describe Merge Conflicts
   *
   * @remarks
   * Returns information about one or more merge conflicts in the attempted merge of two commit
   * specifiers using the squash or three-way merge strategy. If the merge option for the attempted
   * merge is specified as FAST_FORWARD_MERGE, an exception is thrown.
   *
   * @returns Success
   *
   * @throws {@link MergeConflict.DescribeMergeConflictsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeMergeConflicts(
    request: MergeConflict.DescribeMergeConflictsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MergeConflict.DescribeMergeConflictsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeMergeConflicts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeMergeConflictsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MergeConflict.DescribeMergeConflictsError,
      },
      options,
    );
  }

  /**
   * Get Merge Conflicts
   *
   * @remarks
   * Returns information about merge conflicts between the before and after commit IDs for a pull
   * request in a repository.
   *
   * @returns Success
   *
   * @throws {@link MergeConflict.GetMergeConflictsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMergeConflicts(
    request: MergeConflict.GetMergeConflictsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MergeConflict.GetMergeConflictsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetMergeConflicts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetMergeConflictsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MergeConflict.GetMergeConflictsError,
      },
      options,
    );
  }
}

export namespace MergeConflict {
  export type BatchDescribeMergeConflictsRequest = {
    xAmzTarget: XAmzTargetAwsCodeCommitMergeConflictApi;
  };

  export class BatchDescribeMergeConflictsApiError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchDescribeMergeConflictsApiError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeMergeConflictsRequest = {
    xAmzTarget: XAmzTargetDescribeMergeConflicts;
  };

  export class DescribeMergeConflictsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMergeConflictsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetMergeConflictsRequest = {
    xAmzTarget: XAmzTargetGetMergeConflicts;
  };

  export class GetMergeConflictsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetMergeConflictsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
