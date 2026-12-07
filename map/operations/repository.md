<!-- Generated file — do not edit; regenerated with the SDK. -->

# Repository — operations

Accessor: `client.repository` · Source: `src/resources/repository.ts` · 6 operations · Request and error types: namespace `Repository`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codecommit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetRepositories

- **Signature**: `batchGetRepositories(request: Repository.BatchGetRepositoriesRequest, options?: RequestOptions): ApiPromise<undefined, Repository.BatchGetRepositoriesApiError>`
- **Wire**: `POST /#BatchGetRepositories`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Repository.BatchGetRepositoriesApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Repository.BatchGetRepositoriesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCodeCommitRepositoryApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCodeCommitRepositoryApi` | `xAmzTargetAwsCodeCommitRepositoryApiSchema` | `src/models/xamz-target-aws-code-commit-repository-api.ts` |

### createRepository

- **Signature**: `createRepository(request: Repository.CreateRepositoryRequest, options?: RequestOptions): ApiPromise<undefined, Repository.CreateRepositoryError>`
- **Wire**: `POST /#CreateRepository`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Repository.CreateRepositoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Repository.CreateRepositoryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateRepository` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateRepository` | `xAmzTargetCreateRepositorySchema` | `src/models/xamz-target-create-repository.ts` |

### deleteRepository

- **Signature**: `deleteRepository(request: Repository.DeleteRepositoryRequest, options?: RequestOptions): ApiPromise<undefined, Repository.DeleteRepositoryError>`
- **Wire**: `POST /#DeleteRepository`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Repository.DeleteRepositoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Repository.DeleteRepositoryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteRepository` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteRepository` | `xAmzTargetDeleteRepositorySchema` | `src/models/xamz-target-delete-repository.ts` |

### getRepository

- **Signature**: `getRepository(request: Repository.GetRepositoryRequest, options?: RequestOptions): ApiPromise<undefined, Repository.GetRepositoryError>`
- **Wire**: `POST /#GetRepository`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Repository.GetRepositoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Repository.GetRepositoryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRepository` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRepository` | `xAmzTargetGetRepositorySchema` | `src/models/xamz-target-get-repository.ts` |

### listRepositories

- **Signature**: `listRepositories(request: Repository.ListRepositoriesRequest, options?: RequestOptions): ApiPromise<undefined, Repository.ListRepositoriesError>`
- **Wire**: `POST /#ListRepositories`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Repository.ListRepositoriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Repository.ListRepositoriesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRepositories` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRepositories` | `xAmzTargetListRepositoriesSchema` | `src/models/xamz-target-list-repositories.ts` |

### listRepositoriesForApprovalRuleTemplate

- **Signature**: `listRepositoriesForApprovalRuleTemplate(request: Repository.ListRepositoriesForApprovalRuleTemplateRequest, options?: RequestOptions): ApiPromise<undefined, Repository.ListRepositoriesForApprovalRuleTemplateError>`
- **Wire**: `POST /#ListRepositoriesForApprovalRuleTemplate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Repository.ListRepositoriesForApprovalRuleTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Repository.ListRepositoriesForApprovalRuleTemplateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRepositoriesForApprovalRuleTemplate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRepositoriesForApprovalRuleTemplate` | `xAmzTargetListRepositoriesForApprovalRuleTemplateSchema` | `src/models/xamz-target-list-repositories-for-approval-rule-template.ts` |

