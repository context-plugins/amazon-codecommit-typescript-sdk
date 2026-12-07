<!-- Generated file — do not edit; regenerated with the SDK. -->

# CommitApi — operations

Accessor: `client.commitApi` · Source: `src/resources/commit-api.ts` · 3 operations · Request and error types: namespace `CommitApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codecommit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetCommits

- **Signature**: `batchGetCommits(request: CommitApi.BatchGetCommitsRequest, options?: RequestOptions): ApiPromise<undefined, CommitApi.BatchGetCommitsApiError>`
- **Wire**: `POST /#BatchGetCommits`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `CommitApi.BatchGetCommitsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CommitApi.BatchGetCommitsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCodeCommitCommitApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCodeCommitCommitApi` | `xAmzTargetAwsCodeCommitCommitApiSchema` | `src/models/xamz-target-aws-code-commit-commit-api.ts` |

### createCommit

- **Signature**: `createCommit(request: CommitApi.CreateCommitRequest, options?: RequestOptions): ApiPromise<undefined, CommitApi.CreateCommitError>`
- **Wire**: `POST /#CreateCommit`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `CommitApi.CreateCommitError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CommitApi.CreateCommitRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateCommit` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateCommit` | `xAmzTargetCreateCommitSchema` | `src/models/xamz-target-create-commit.ts` |

### getCommit

- **Signature**: `getCommit(request: CommitApi.GetCommitRequest, options?: RequestOptions): ApiPromise<undefined, CommitApi.GetCommitError>`
- **Wire**: `POST /#GetCommit`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `CommitApi.GetCommitError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CommitApi.GetCommitRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCommit` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCommit` | `xAmzTargetGetCommitSchema` | `src/models/xamz-target-get-commit.ts` |

