<!-- Generated file — do not edit; regenerated with the SDK. -->

# ApprovalRuleTemplateApi — operations

Accessor: `client.approvalRuleTemplateApi` · Source: `src/resources/approval-rule-template-api.ts` · 8 operations · Request and error types: namespace `ApprovalRuleTemplateApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codecommit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateApprovalRuleTemplateWithRepository

- **Signature**: `associateApprovalRuleTemplateWithRepository(request: ApprovalRuleTemplateApi.AssociateApprovalRuleTemplateWithRepositoryRequest, options?: RequestOptions): ApiPromise<undefined, ApprovalRuleTemplateApi.AssociateApprovalRuleTemplateWithRepositoryError>`
- **Wire**: `POST /#AssociateApprovalRuleTemplateWithRepository`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `ApprovalRuleTemplateApi.AssociateApprovalRuleTemplateWithRepositoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApprovalRuleTemplateApi.AssociateApprovalRuleTemplateWithRepositoryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### batchAssociateApprovalRuleTemplateWithRepositories

- **Signature**: `batchAssociateApprovalRuleTemplateWithRepositories(request: ApprovalRuleTemplateApi.BatchAssociateApprovalRuleTemplateWithRepositoriesRequest, options?: RequestOptions): ApiPromise<undefined, ApprovalRuleTemplateApi.BatchAssociateApprovalRuleTemplateWithRepositoriesApiError>`
- **Wire**: `POST /#BatchAssociateApprovalRuleTemplateWithRepositories`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `ApprovalRuleTemplateApi.BatchAssociateApprovalRuleTemplateWithRepositoriesApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApprovalRuleTemplateApi.BatchAssociateApprovalRuleTemplateWithRepositoriesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchAssociateApprovalRuleTemplateWithRepositories` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchAssociateApprovalRuleTemplateWithRepositories` | `xAmzTargetBatchAssociateApprovalRuleTemplateWithRepositoriesSchema` | `src/models/xamz-target-batch-associate-approval-rule-template-with-repositories.ts` |

### batchDisassociateApprovalRuleTemplateFromRepositories

- **Signature**: `batchDisassociateApprovalRuleTemplateFromRepositories(request: ApprovalRuleTemplateApi.BatchDisassociateApprovalRuleTemplateFromRepositoriesRequest, options?: RequestOptions): ApiPromise<undefined, ApprovalRuleTemplateApi.BatchDisassociateApprovalRuleTemplateFromRepositoriesApiError>`
- **Wire**: `POST /#BatchDisassociateApprovalRuleTemplateFromRepositories`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `ApprovalRuleTemplateApi.BatchDisassociateApprovalRuleTemplateFromRepositoriesApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApprovalRuleTemplateApi.BatchDisassociateApprovalRuleTemplateFromRepositoriesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchDisassociateApprovalRuleTemplateFromRepositories` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchDisassociateApprovalRuleTemplateFromRepositories` | `xAmzTargetBatchDisassociateApprovalRuleTemplateFromRepositoriesSchema` | `src/models/xamz-target-batch-disassociate-approval-rule-template-from-repositories.ts` |

### createApprovalRuleTemplate

- **Signature**: `createApprovalRuleTemplate(request: ApprovalRuleTemplateApi.CreateApprovalRuleTemplateRequest, options?: RequestOptions): ApiPromise<undefined, ApprovalRuleTemplateApi.CreateApprovalRuleTemplateError>`
- **Wire**: `POST /#CreateApprovalRuleTemplate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `ApprovalRuleTemplateApi.CreateApprovalRuleTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApprovalRuleTemplateApi.CreateApprovalRuleTemplateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateApprovalRuleTemplate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateApprovalRuleTemplate` | `xAmzTargetCreateApprovalRuleTemplateSchema` | `src/models/xamz-target-create-approval-rule-template.ts` |

### deleteApprovalRuleTemplate

- **Signature**: `deleteApprovalRuleTemplate(request: ApprovalRuleTemplateApi.DeleteApprovalRuleTemplateRequest, options?: RequestOptions): ApiPromise<undefined, ApprovalRuleTemplateApi.DeleteApprovalRuleTemplateError>`
- **Wire**: `POST /#DeleteApprovalRuleTemplate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `ApprovalRuleTemplateApi.DeleteApprovalRuleTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApprovalRuleTemplateApi.DeleteApprovalRuleTemplateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteApprovalRuleTemplate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteApprovalRuleTemplate` | `xAmzTargetDeleteApprovalRuleTemplateSchema` | `src/models/xamz-target-delete-approval-rule-template.ts` |

### disassociateApprovalRuleTemplateFromRepository

- **Signature**: `disassociateApprovalRuleTemplateFromRepository(request: ApprovalRuleTemplateApi.DisassociateApprovalRuleTemplateFromRepositoryRequest, options?: RequestOptions): ApiPromise<undefined, ApprovalRuleTemplateApi.DisassociateApprovalRuleTemplateFromRepositoryError>`
- **Wire**: `POST /#DisassociateApprovalRuleTemplateFromRepository`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `ApprovalRuleTemplateApi.DisassociateApprovalRuleTemplateFromRepositoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApprovalRuleTemplateApi.DisassociateApprovalRuleTemplateFromRepositoryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisassociateApprovalRuleTemplateFromRepository` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisassociateApprovalRuleTemplateFromRepository` | `xAmzTargetDisassociateApprovalRuleTemplateFromRepositorySchema` | `src/models/xamz-target-disassociate-approval-rule-template-from-repository.ts` |

### getApprovalRuleTemplate

- **Signature**: `getApprovalRuleTemplate(request: ApprovalRuleTemplateApi.GetApprovalRuleTemplateRequest, options?: RequestOptions): ApiPromise<undefined, ApprovalRuleTemplateApi.GetApprovalRuleTemplateError>`
- **Wire**: `POST /#GetApprovalRuleTemplate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `ApprovalRuleTemplateApi.GetApprovalRuleTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApprovalRuleTemplateApi.GetApprovalRuleTemplateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetApprovalRuleTemplate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetApprovalRuleTemplate` | `xAmzTargetGetApprovalRuleTemplateSchema` | `src/models/xamz-target-get-approval-rule-template.ts` |

### listApprovalRuleTemplates

- **Signature**: `listApprovalRuleTemplates(request: ApprovalRuleTemplateApi.ListApprovalRuleTemplatesRequest, options?: RequestOptions): ApiPromise<undefined, ApprovalRuleTemplateApi.ListApprovalRuleTemplatesError>`
- **Wire**: `POST /#ListApprovalRuleTemplates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `ApprovalRuleTemplateApi.ListApprovalRuleTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ApprovalRuleTemplateApi.ListApprovalRuleTemplatesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListApprovalRuleTemplates` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListApprovalRuleTemplates` | `xAmzTargetListApprovalRuleTemplatesSchema` | `src/models/xamz-target-list-approval-rule-templates.ts` |

