<!-- Generated file — do not edit; regenerated with the SDK. -->

# PullRequestApi — operations

Accessor: `client.pullRequestApi` · Source: `src/resources/pull-request-api.ts` · 3 operations · Request and error types: namespace `PullRequestApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codecommit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPullRequest

- **Signature**: `createPullRequest(request: PullRequestApi.CreatePullRequestRequest, options?: RequestOptions): ApiPromise<undefined, PullRequestApi.CreatePullRequestError>`
- **Wire**: `POST /#CreatePullRequest`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `PullRequestApi.CreatePullRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PullRequestApi.CreatePullRequestRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCodeCommitPullRequestApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCodeCommitPullRequestApi` | `xAmzTargetAwsCodeCommitPullRequestApiSchema` | `src/models/xamz-target-aws-code-commit-pull-request-api.ts` |

### getPullRequest

- **Signature**: `getPullRequest(request: PullRequestApi.GetPullRequestRequest, options?: RequestOptions): ApiPromise<undefined, PullRequestApi.GetPullRequestError>`
- **Wire**: `POST /#GetPullRequest`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `PullRequestApi.GetPullRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PullRequestApi.GetPullRequestRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetPullRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetPullRequest` | `xAmzTargetGetPullRequestSchema` | `src/models/xamz-target-get-pull-request.ts` |

### listPullRequests

- **Signature**: `listPullRequests(request: PullRequestApi.ListPullRequestsRequest, options?: RequestOptions): ApiPromise<undefined, PullRequestApi.ListPullRequestsError>`
- **Wire**: `POST /#ListPullRequests`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `PullRequestApi.ListPullRequestsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PullRequestApi.ListPullRequestsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPullRequests` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPullRequests` | `xAmzTargetListPullRequestsSchema` | `src/models/xamz-target-list-pull-requests.ts` |

