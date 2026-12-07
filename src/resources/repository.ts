import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCodeCommitRepositoryApiSchema,
  type XAmzTargetAwsCodeCommitRepositoryApi,
} from "../models/xamz-target-aws-code-commit-repository-api.js";
import {
  xAmzTargetCreateRepositorySchema,
  type XAmzTargetCreateRepository,
} from "../models/xamz-target-create-repository.js";
import {
  xAmzTargetDeleteRepositorySchema,
  type XAmzTargetDeleteRepository,
} from "../models/xamz-target-delete-repository.js";
import {
  xAmzTargetGetRepositorySchema,
  type XAmzTargetGetRepository,
} from "../models/xamz-target-get-repository.js";
import {
  xAmzTargetListRepositoriesForApprovalRuleTemplateSchema,
  type XAmzTargetListRepositoriesForApprovalRuleTemplate,
} from "../models/xamz-target-list-repositories-for-approval-rule-template.js";
import {
  xAmzTargetListRepositoriesSchema,
  type XAmzTargetListRepositories,
} from "../models/xamz-target-list-repositories.js";
import type { Servers } from "../servers.js";

export class Repository {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Repositories
   *
   * @remarks
   * Returns information about one or more repositories. The description field for a repository
   * accepts all HTML characters and all valid Unicode characters. Applications that do not
   * HTML-encode the description and display it in a webpage can expose users to potentially
   * malicious code. Make sure that you HTML-encode the description field in any application that
   * uses this API to display the repository description on a webpage.
   *
   * @returns Success
   *
   * @throws {@link Repository.BatchGetRepositoriesApiError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetRepositories(
    request: Repository.BatchGetRepositoriesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Repository.BatchGetRepositoriesApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchGetRepositories"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCodeCommitRepositoryApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Repository.BatchGetRepositoriesApiError,
      },
      options,
    );
  }

  /**
   * Create Repository
   *
   * @remarks
   * Creates a new, empty repository.
   *
   * @returns Success
   *
   * @throws {@link Repository.CreateRepositoryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createRepository(
    request: Repository.CreateRepositoryRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Repository.CreateRepositoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateRepository"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateRepositorySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Repository.CreateRepositoryError,
      },
      options,
    );
  }

  /**
   * Delete Repository
   *
   * @remarks
   * Deletes a repository. If a specified repository was already deleted, a null repository ID is
   * returned. Deleting a repository also deletes all associated objects and metadata. After a
   * repository is deleted, all future push calls to the deleted repository fail.
   *
   * @returns Success
   *
   * @throws {@link Repository.DeleteRepositoryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRepository(
    request: Repository.DeleteRepositoryRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Repository.DeleteRepositoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteRepository"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteRepositorySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Repository.DeleteRepositoryError,
      },
      options,
    );
  }

  /**
   * Get Repository
   *
   * @remarks
   * Returns information about a repository. The description field for a repository accepts all HTML
   * characters and all valid Unicode characters. Applications that do not HTML-encode the
   * description and display it in a webpage can expose users to potentially malicious code. Make
   * sure that you HTML-encode the description field in any application that uses this API to
   * display the repository description on a webpage.
   *
   * @returns Success
   *
   * @throws {@link Repository.GetRepositoryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRepository(
    request: Repository.GetRepositoryRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Repository.GetRepositoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRepository"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetRepositorySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Repository.GetRepositoryError,
      },
      options,
    );
  }

  /**
   * List Repositories
   *
   * @remarks
   * Gets information about one or more repositories.
   *
   * @returns Success
   *
   * @throws {@link Repository.ListRepositoriesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRepositories(
    request: Repository.ListRepositoriesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Repository.ListRepositoriesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListRepositories"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListRepositoriesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Repository.ListRepositoriesError,
      },
      options,
    );
  }

  /**
   * List Repositories For Approval Rule Template
   *
   * @remarks
   * Lists all repositories associated with the specified approval rule template.
   *
   * @returns Success
   *
   * @throws {@link Repository.ListRepositoriesForApprovalRuleTemplateError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRepositoriesForApprovalRuleTemplate(
    request: Repository.ListRepositoriesForApprovalRuleTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Repository.ListRepositoriesForApprovalRuleTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListRepositoriesForApprovalRuleTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListRepositoriesForApprovalRuleTemplateSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Repository.ListRepositoriesForApprovalRuleTemplateError,
      },
      options,
    );
  }
}

export namespace Repository {
  export type BatchGetRepositoriesRequest = {
    xAmzTarget: XAmzTargetAwsCodeCommitRepositoryApi;
  };

  export class BatchGetRepositoriesApiError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetRepositoriesApiError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateRepositoryRequest = {
    xAmzTarget: XAmzTargetCreateRepository;
  };

  export class CreateRepositoryError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateRepositoryError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteRepositoryRequest = {
    xAmzTarget: XAmzTargetDeleteRepository;
  };

  export class DeleteRepositoryError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRepositoryError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetRepositoryRequest = {
    xAmzTarget: XAmzTargetGetRepository;
  };

  export class GetRepositoryError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetRepositoryError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListRepositoriesRequest = {
    xAmzTarget: XAmzTargetListRepositories;
  };

  export class ListRepositoriesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListRepositoriesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListRepositoriesForApprovalRuleTemplateRequest = {
    xAmzTarget: XAmzTargetListRepositoriesForApprovalRuleTemplate;
  };

  export class ListRepositoriesForApprovalRuleTemplateError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListRepositoriesForApprovalRuleTemplateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
