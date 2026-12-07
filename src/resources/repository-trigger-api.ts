import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCodeCommitRepositoryTriggerApiSchema,
  type XAmzTargetAwsCodeCommitRepositoryTriggerApi,
} from "../models/xamz-target-aws-code-commit-repository-trigger-api.js";
import {
  xAmzTargetPutRepositoryTriggersSchema,
  type XAmzTargetPutRepositoryTriggers,
} from "../models/xamz-target-put-repository-triggers.js";
import {
  xAmzTargetTestRepositoryTriggersSchema,
  type XAmzTargetTestRepositoryTriggers,
} from "../models/xamz-target-test-repository-triggers.js";
import type { Servers } from "../servers.js";

export class RepositoryTriggerApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Repository Triggers
   *
   * @remarks
   * Gets information about triggers configured for a repository.
   *
   * @returns Success
   *
   * @throws {@link RepositoryTriggerApi.GetRepositoryTriggersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRepositoryTriggers(
    request: RepositoryTriggerApi.GetRepositoryTriggersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, RepositoryTriggerApi.GetRepositoryTriggersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRepositoryTriggers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCodeCommitRepositoryTriggerApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RepositoryTriggerApi.GetRepositoryTriggersError,
      },
      options,
    );
  }

  /**
   * Put Repository Triggers
   *
   * @remarks
   * Replaces all triggers for a repository. Used to create or delete triggers.
   *
   * @returns Success
   *
   * @throws {@link RepositoryTriggerApi.PutRepositoryTriggersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putRepositoryTriggers(
    request: RepositoryTriggerApi.PutRepositoryTriggersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, RepositoryTriggerApi.PutRepositoryTriggersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutRepositoryTriggers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutRepositoryTriggersSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RepositoryTriggerApi.PutRepositoryTriggersError,
      },
      options,
    );
  }

  /**
   * Test Repository Triggers
   *
   * @remarks
   * Tests the functionality of repository triggers by sending information to the trigger target. If
   * real data is available in the repository, the test sends data from the last commit. If no data
   * is available, sample data is generated.
   *
   * @returns Success
   *
   * @throws {@link RepositoryTriggerApi.TestRepositoryTriggersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  testRepositoryTriggers(
    request: RepositoryTriggerApi.TestRepositoryTriggersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, RepositoryTriggerApi.TestRepositoryTriggersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TestRepositoryTriggers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTestRepositoryTriggersSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RepositoryTriggerApi.TestRepositoryTriggersError,
      },
      options,
    );
  }
}

export namespace RepositoryTriggerApi {
  export type GetRepositoryTriggersRequest = {
    xAmzTarget: XAmzTargetAwsCodeCommitRepositoryTriggerApi;
  };

  export class GetRepositoryTriggersError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetRepositoryTriggersError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutRepositoryTriggersRequest = {
    xAmzTarget: XAmzTargetPutRepositoryTriggers;
  };

  export class PutRepositoryTriggersError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutRepositoryTriggersError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TestRepositoryTriggersRequest = {
    xAmzTarget: XAmzTargetTestRepositoryTriggers;
  };

  export class TestRepositoryTriggersError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TestRepositoryTriggersError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
