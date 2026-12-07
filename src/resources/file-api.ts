import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCodeCommitFileApiSchema,
  type XAmzTargetAwsCodeCommitFileApi,
} from "../models/xamz-target-aws-code-commit-file-api.js";
import { xAmzTargetGetFileSchema, type XAmzTargetGetFile } from "../models/xamz-target-get-file.js";
import { xAmzTargetPutFileSchema, type XAmzTargetPutFile } from "../models/xamz-target-put-file.js";
import type { Servers } from "../servers.js";

export class FileApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete File
   *
   * @remarks
   * Deletes a specified file from a specified branch. A commit is created on the branch that
   * contains the revision. The file still exists in the commits earlier to the commit that contains
   * the deletion.
   *
   * @returns Success
   *
   * @throws {@link FileApi.DeleteFileError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteFile(
    request: FileApi.DeleteFileRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, FileApi.DeleteFileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteFile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAwsCodeCommitFileApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: FileApi.DeleteFileError,
      },
      options,
    );
  }

  /**
   * Get File
   *
   * @remarks
   * Returns the base-64 encoded contents of a specified file and its metadata.
   *
   * @returns Success
   *
   * @throws {@link FileApi.GetFileError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getFile(
    request: FileApi.GetFileRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, FileApi.GetFileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetFile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetFileSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: FileApi.GetFileError,
      },
      options,
    );
  }

  /**
   * Put File
   *
   * @remarks
   * Adds or updates a file in a branch in an CodeCommit repository, and generates a commit for the
   * addition in the specified branch.
   *
   * @returns Success
   *
   * @throws {@link FileApi.PutFileError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCodecommitError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putFile(
    request: FileApi.PutFileRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, FileApi.PutFileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutFile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutFileSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: FileApi.PutFileError,
      },
      options,
    );
  }
}

export namespace FileApi {
  export type DeleteFileRequest = {
    xAmzTarget: XAmzTargetAwsCodeCommitFileApi;
  };

  export class DeleteFileError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFileError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetFileRequest = {
    xAmzTarget: XAmzTargetGetFile;
  };

  export class GetFileError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetFileError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutFileRequest = {
    xAmzTarget: XAmzTargetPutFile;
  };

  export class PutFileError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutFileError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
