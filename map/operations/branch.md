<!-- Generated file — do not edit; regenerated with the SDK. -->

# Branch — operations

Accessor: `client.branch` · Source: `src/resources/branch.ts` · 3 operations · Request and error types: namespace `Branch`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codecommit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createBranch

- **Signature**: `createBranch(request: Branch.CreateBranchRequest, options?: RequestOptions): ApiPromise<undefined, Branch.CreateBranchError>`
- **Wire**: `POST /#CreateBranch`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Branch.CreateBranchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Branch.CreateBranchRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCodeCommitBranchApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCodeCommitBranchApi` | `xAmzTargetAwsCodeCommitBranchApiSchema` | `src/models/xamz-target-aws-code-commit-branch-api.ts` |

### deleteBranch

- **Signature**: `deleteBranch(request: Branch.DeleteBranchRequest, options?: RequestOptions): ApiPromise<undefined, Branch.DeleteBranchError>`
- **Wire**: `POST /#DeleteBranch`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Branch.DeleteBranchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Branch.DeleteBranchRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteBranch` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteBranch` | `xAmzTargetDeleteBranchSchema` | `src/models/xamz-target-delete-branch.ts` |

### getBranch

- **Signature**: `getBranch(request: Branch.GetBranchRequest, options?: RequestOptions): ApiPromise<undefined, Branch.GetBranchError>`
- **Wire**: `POST /#GetBranch`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Branch.GetBranchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Branch.GetBranchRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetBranch` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetBranch` | `xAmzTargetGetBranchSchema` | `src/models/xamz-target-get-branch.ts` |

