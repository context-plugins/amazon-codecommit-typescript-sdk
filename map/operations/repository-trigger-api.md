<!-- Generated file — do not edit; regenerated with the SDK. -->

# RepositoryTriggerApi — operations

Accessor: `client.repositoryTriggerApi` · Source: `src/resources/repository-trigger-api.ts` · 3 operations · Request and error types: namespace `RepositoryTriggerApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codecommit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getRepositoryTriggers

- **Signature**: `getRepositoryTriggers(request: RepositoryTriggerApi.GetRepositoryTriggersRequest, options?: RequestOptions): ApiPromise<undefined, RepositoryTriggerApi.GetRepositoryTriggersError>`
- **Wire**: `POST /#GetRepositoryTriggers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `RepositoryTriggerApi.GetRepositoryTriggersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RepositoryTriggerApi.GetRepositoryTriggersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCodeCommitRepositoryTriggerApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCodeCommitRepositoryTriggerApi` | `xAmzTargetAwsCodeCommitRepositoryTriggerApiSchema` | `src/models/xamz-target-aws-code-commit-repository-trigger-api.ts` |

### putRepositoryTriggers

- **Signature**: `putRepositoryTriggers(request: RepositoryTriggerApi.PutRepositoryTriggersRequest, options?: RequestOptions): ApiPromise<undefined, RepositoryTriggerApi.PutRepositoryTriggersError>`
- **Wire**: `POST /#PutRepositoryTriggers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `RepositoryTriggerApi.PutRepositoryTriggersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RepositoryTriggerApi.PutRepositoryTriggersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutRepositoryTriggers` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutRepositoryTriggers` | `xAmzTargetPutRepositoryTriggersSchema` | `src/models/xamz-target-put-repository-triggers.ts` |

### testRepositoryTriggers

- **Signature**: `testRepositoryTriggers(request: RepositoryTriggerApi.TestRepositoryTriggersRequest, options?: RequestOptions): ApiPromise<undefined, RepositoryTriggerApi.TestRepositoryTriggersError>`
- **Wire**: `POST /#TestRepositoryTriggers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `RepositoryTriggerApi.TestRepositoryTriggersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RepositoryTriggerApi.TestRepositoryTriggersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTestRepositoryTriggers` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTestRepositoryTriggers` | `xAmzTargetTestRepositoryTriggersSchema` | `src/models/xamz-target-test-repository-triggers.ts` |

