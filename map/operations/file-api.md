<!-- Generated file — do not edit; regenerated with the SDK. -->

# FileApi — operations

Accessor: `client.fileApi` · Source: `src/resources/file-api.ts` · 3 operations · Request and error types: namespace `FileApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codecommit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteFile

- **Signature**: `deleteFile(request: FileApi.DeleteFileRequest, options?: RequestOptions): ApiPromise<undefined, FileApi.DeleteFileError>`
- **Wire**: `POST /#DeleteFile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `FileApi.DeleteFileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FileApi.DeleteFileRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCodeCommitFileApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCodeCommitFileApi` | `xAmzTargetAwsCodeCommitFileApiSchema` | `src/models/xamz-target-aws-code-commit-file-api.ts` |

### getFile

- **Signature**: `getFile(request: FileApi.GetFileRequest, options?: RequestOptions): ApiPromise<undefined, FileApi.GetFileError>`
- **Wire**: `POST /#GetFile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `FileApi.GetFileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FileApi.GetFileRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetFile` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetFile` | `xAmzTargetGetFileSchema` | `src/models/xamz-target-get-file.ts` |

### putFile

- **Signature**: `putFile(request: FileApi.PutFileRequest, options?: RequestOptions): ApiPromise<undefined, FileApi.PutFileError>`
- **Wire**: `POST /#PutFile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `FileApi.PutFileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FileApi.PutFileRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutFile` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutFile` | `xAmzTargetPutFileSchema` | `src/models/xamz-target-put-file.ts` |

