import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetBatchAssociateApprovalRuleTemplateWithRepositoriesSchema,
  type XAmzTargetBatchAssociateApprovalRuleTemplateWithRepositories,
} from "../models/xamz-target-batch-associate-approval-rule-template-with-repositories.js";
import {
  xAmzTargetBatchDisassociateApprovalRuleTemplateFromRepositoriesSchema,
  type XAmzTargetBatchDisassociateApprovalRuleTemplateFromRepositories,
} from "../models/xamz-target-batch-disassociate-approval-rule-template-from-repositories.js";
import {
  xAmzTargetCreateApprovalRuleTemplateSchema,
  type XAmzTargetCreateApprovalRuleTemplate,
} from "../models/xamz-target-create-approval-rule-template.js";
import {
  xAmzTargetDeleteApprovalRuleTemplateSchema,
  type XAmzTargetDeleteApprovalRuleTemplate,
} from "../models/xamz-target-delete-approval-rule-template.js";
import {
  xAmzTargetDisassociateApprovalRuleTemplateFromRepositorySchema,
  type XAmzTargetDisassociateApprovalRuleTemplateFromRepository,
} from "../models/xamz-target-disassociate-approval-rule-template-from-repository.js";
import {
  xAmzTargetGetApprovalRuleTemplateSchema,
  type XAmzTargetGetApprovalRuleTemplate,
} from "../models/xamz-target-get-approval-rule-template.js";
import {
  xAmzTargetListApprovalRuleTemplatesSchema,
  type XAmzTargetListApprovalRuleTemplates,
} from "../models/xamz-target-list-approval-rule-templates.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class ApprovalRuleTemplateApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Approval Rule Template With Repository
   *
   * @remarks
   * Creates an association between an approval rule template and a specified repository. Then, the
   * next time a pull request is created in the repository where the destination reference (if
   * specified) matches the destination reference (branch) for the pull request, an approval rule
   * that matches the template conditions is automatically created for that pull request. If no
   * destination references are specified in the template, an approval rule that matches the
   * template contents is created for all pull requests in that repository.
   *
   * @returns Success
   *
   * @throws {@link ApprovalRuleTemplateApi.AssociateApprovalRuleTemplateWithRepositoryError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateApprovalRuleTemplateWithRepository(
    request: ApprovalRuleTemplateApi.AssociateApprovalRuleTemplateWithRepositoryRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApprovalRuleTemplateApi.AssociateApprovalRuleTemplateWithRepositoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AssociateApprovalRuleTemplateWithRepository"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApprovalRuleTemplateApi.AssociateApprovalRuleTemplateWithRepositoryError,
      },
      options,
    );
  }

  /**
   * Batch Associate Approval Rule Template With Repositories
   *
   * @remarks
   * Creates an association between an approval rule template and one or more specified
   * repositories.
   *
   * @returns Success
   *
   * @throws {@link
   * ApprovalRuleTemplateApi.BatchAssociateApprovalRuleTemplateWithRepositoriesApiError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchAssociateApprovalRuleTemplateWithRepositories(
    request: ApprovalRuleTemplateApi.BatchAssociateApprovalRuleTemplateWithRepositoriesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    undefined,
    ApprovalRuleTemplateApi.BatchAssociateApprovalRuleTemplateWithRepositoriesApiError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchAssociateApprovalRuleTemplateWithRepositories"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetBatchAssociateApprovalRuleTemplateWithRepositoriesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApprovalRuleTemplateApi.BatchAssociateApprovalRuleTemplateWithRepositoriesApiError,
      },
      options,
    );
  }

  /**
   * Batch Disassociate Approval Rule Template From Repositories
   *
   * @remarks
   * Removes the association between an approval rule template and one or more specified
   * repositories.
   *
   * @returns Success
   *
   * @throws {@link
   * ApprovalRuleTemplateApi.BatchDisassociateApprovalRuleTemplateFromRepositoriesApiError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDisassociateApprovalRuleTemplateFromRepositories(
    request: ApprovalRuleTemplateApi.BatchDisassociateApprovalRuleTemplateFromRepositoriesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    undefined,
    ApprovalRuleTemplateApi.BatchDisassociateApprovalRuleTemplateFromRepositoriesApiError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchDisassociateApprovalRuleTemplateFromRepositories"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetBatchDisassociateApprovalRuleTemplateFromRepositoriesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApprovalRuleTemplateApi.BatchDisassociateApprovalRuleTemplateFromRepositoriesApiError,
      },
      options,
    );
  }

  /**
   * Create Approval Rule Template
   *
   * @remarks
   * Creates a template for approval rules that can then be associated with one or more repositories
   * in your Amazon Web Services account. When you associate a template with a repository,
   * CodeCommit creates an approval rule that matches the conditions of the template for all pull
   * requests that meet the conditions of the template. For more information, see
   * AssociateApprovalRuleTemplateWithRepository.
   *
   * @returns Success
   *
   * @throws {@link ApprovalRuleTemplateApi.CreateApprovalRuleTemplateError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createApprovalRuleTemplate(
    request: ApprovalRuleTemplateApi.CreateApprovalRuleTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApprovalRuleTemplateApi.CreateApprovalRuleTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateApprovalRuleTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateApprovalRuleTemplateSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApprovalRuleTemplateApi.CreateApprovalRuleTemplateError,
      },
      options,
    );
  }

  /**
   * Delete Approval Rule Template
   *
   * @remarks
   * Deletes a specified approval rule template. Deleting a template does not remove approval rules
   * on pull requests already created with the template.
   *
   * @returns Success
   *
   * @throws {@link ApprovalRuleTemplateApi.DeleteApprovalRuleTemplateError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteApprovalRuleTemplate(
    request: ApprovalRuleTemplateApi.DeleteApprovalRuleTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApprovalRuleTemplateApi.DeleteApprovalRuleTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteApprovalRuleTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteApprovalRuleTemplateSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApprovalRuleTemplateApi.DeleteApprovalRuleTemplateError,
      },
      options,
    );
  }

  /**
   * Disassociate Approval Rule Template From Repository
   *
   * @remarks
   * Removes the association between a template and a repository so that approval rules based on the
   * template are not automatically created when pull requests are created in the specified
   * repository. This does not delete any approval rules previously created for pull requests
   * through the template association.
   *
   * @returns Success
   *
   * @throws {@link ApprovalRuleTemplateApi.DisassociateApprovalRuleTemplateFromRepositoryError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateApprovalRuleTemplateFromRepository(
    request: ApprovalRuleTemplateApi.DisassociateApprovalRuleTemplateFromRepositoryRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApprovalRuleTemplateApi.DisassociateApprovalRuleTemplateFromRepositoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisassociateApprovalRuleTemplateFromRepository"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDisassociateApprovalRuleTemplateFromRepositorySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApprovalRuleTemplateApi.DisassociateApprovalRuleTemplateFromRepositoryError,
      },
      options,
    );
  }

  /**
   * Get Approval Rule Template
   *
   * @remarks
   * Returns information about a specified approval rule template.
   *
   * @returns Success
   *
   * @throws {@link ApprovalRuleTemplateApi.GetApprovalRuleTemplateError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getApprovalRuleTemplate(
    request: ApprovalRuleTemplateApi.GetApprovalRuleTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApprovalRuleTemplateApi.GetApprovalRuleTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetApprovalRuleTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetApprovalRuleTemplateSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApprovalRuleTemplateApi.GetApprovalRuleTemplateError,
      },
      options,
    );
  }

  /**
   * List Approval Rule Templates
   *
   * @remarks
   * Lists all approval rule templates in the specified Amazon Web Services Region in your Amazon
   * Web Services account. If an Amazon Web Services Region is not specified, the Amazon Web
   * Services Region where you are signed in is used.
   *
   * @returns Success
   *
   * @throws {@link ApprovalRuleTemplateApi.ListApprovalRuleTemplatesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listApprovalRuleTemplates(
    request: ApprovalRuleTemplateApi.ListApprovalRuleTemplatesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApprovalRuleTemplateApi.ListApprovalRuleTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListApprovalRuleTemplates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListApprovalRuleTemplatesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApprovalRuleTemplateApi.ListApprovalRuleTemplatesError,
      },
      options,
    );
  }
}

export namespace ApprovalRuleTemplateApi {
  export type AssociateApprovalRuleTemplateWithRepositoryRequest = {
    xAmzTarget: XAmzTarget;
  };

  export class AssociateApprovalRuleTemplateWithRepositoryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AssociateApprovalRuleTemplateWithRepositoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type BatchAssociateApprovalRuleTemplateWithRepositoriesRequest = {
    xAmzTarget: XAmzTargetBatchAssociateApprovalRuleTemplateWithRepositories;
  };

  export class BatchAssociateApprovalRuleTemplateWithRepositoriesApiError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchAssociateApprovalRuleTemplateWithRepositoriesApiError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type BatchDisassociateApprovalRuleTemplateFromRepositoriesRequest = {
    xAmzTarget: XAmzTargetBatchDisassociateApprovalRuleTemplateFromRepositories;
  };

  export class BatchDisassociateApprovalRuleTemplateFromRepositoriesApiError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchDisassociateApprovalRuleTemplateFromRepositoriesApiError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateApprovalRuleTemplateRequest = {
    xAmzTarget: XAmzTargetCreateApprovalRuleTemplate;
  };

  export class CreateApprovalRuleTemplateError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateApprovalRuleTemplateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteApprovalRuleTemplateRequest = {
    xAmzTarget: XAmzTargetDeleteApprovalRuleTemplate;
  };

  export class DeleteApprovalRuleTemplateError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApprovalRuleTemplateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DisassociateApprovalRuleTemplateFromRepositoryRequest = {
    xAmzTarget: XAmzTargetDisassociateApprovalRuleTemplateFromRepository;
  };

  export class DisassociateApprovalRuleTemplateFromRepositoryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateApprovalRuleTemplateFromRepositoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetApprovalRuleTemplateRequest = {
    xAmzTarget: XAmzTargetGetApprovalRuleTemplate;
  };

  export class GetApprovalRuleTemplateError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetApprovalRuleTemplateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListApprovalRuleTemplatesRequest = {
    xAmzTarget: XAmzTargetListApprovalRuleTemplates;
  };

  export class ListApprovalRuleTemplatesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListApprovalRuleTemplatesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
