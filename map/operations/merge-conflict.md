<!-- Generated file — do not edit; regenerated with the SDK. -->

# MergeConflict — operations

Accessor: `client.mergeConflict` · Source: `src/resources/merge-conflict.ts` · 3 operations · Request and error types: namespace `MergeConflict`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codecommit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchDescribeMergeConflicts

- **Signature**: `batchDescribeMergeConflicts(request: MergeConflict.BatchDescribeMergeConflictsRequest, options?: RequestOptions): ApiPromise<undefined, MergeConflict.BatchDescribeMergeConflictsApiError>`
- **Wire**: `POST /#BatchDescribeMergeConflicts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `MergeConflict.BatchDescribeMergeConflictsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MergeConflict.BatchDescribeMergeConflictsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCodeCommitMergeConflictApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCodeCommitMergeConflictApi` | `xAmzTargetAwsCodeCommitMergeConflictApiSchema` | `src/models/xamz-target-aws-code-commit-merge-conflict-api.ts` |

### describeMergeConflicts

- **Signature**: `describeMergeConflicts(request: MergeConflict.DescribeMergeConflictsRequest, options?: RequestOptions): ApiPromise<undefined, MergeConflict.DescribeMergeConflictsError>`
- **Wire**: `POST /#DescribeMergeConflicts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `MergeConflict.DescribeMergeConflictsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MergeConflict.DescribeMergeConflictsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeMergeConflicts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeMergeConflicts` | `xAmzTargetDescribeMergeConflictsSchema` | `src/models/xamz-target-describe-merge-conflicts.ts` |

### getMergeConflicts

- **Signature**: `getMergeConflicts(request: MergeConflict.GetMergeConflictsRequest, options?: RequestOptions): ApiPromise<undefined, MergeConflict.GetMergeConflictsError>`
- **Wire**: `POST /#GetMergeConflicts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `MergeConflict.GetMergeConflictsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MergeConflict.GetMergeConflictsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetMergeConflicts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetMergeConflicts` | `xAmzTargetGetMergeConflictsSchema` | `src/models/xamz-target-get-merge-conflicts.ts` |

