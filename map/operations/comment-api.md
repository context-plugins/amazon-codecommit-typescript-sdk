<!-- Generated file — do not edit; regenerated with the SDK. -->

# CommentApi — operations

Accessor: `client.commentApi` · Source: `src/resources/comment-api.ts` · 4 operations · Request and error types: namespace `CommentApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codecommit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getComment

- **Signature**: `getComment(request: CommentApi.GetCommentRequest, options?: RequestOptions): ApiPromise<undefined, CommentApi.GetCommentError>`
- **Wire**: `POST /#GetComment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `CommentApi.GetCommentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CommentApi.GetCommentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCodeCommitCommentApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCodeCommitCommentApi` | `xAmzTargetAwsCodeCommitCommentApiSchema` | `src/models/xamz-target-aws-code-commit-comment-api.ts` |

### getCommentsForComparedCommit

- **Signature**: `getCommentsForComparedCommit(request: CommentApi.GetCommentsForComparedCommitRequest, options?: RequestOptions): ApiPromise<undefined, CommentApi.GetCommentsForComparedCommitError>`
- **Wire**: `POST /#GetCommentsForComparedCommit`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `CommentApi.GetCommentsForComparedCommitError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CommentApi.GetCommentsForComparedCommitRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCommentsForComparedCommit` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCommentsForComparedCommit` | `xAmzTargetGetCommentsForComparedCommitSchema` | `src/models/xamz-target-get-comments-for-compared-commit.ts` |

### getCommentsForPullRequest

- **Signature**: `getCommentsForPullRequest(request: CommentApi.GetCommentsForPullRequestRequest, options?: RequestOptions): ApiPromise<undefined, CommentApi.GetCommentsForPullRequestError>`
- **Wire**: `POST /#GetCommentsForPullRequest`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `CommentApi.GetCommentsForPullRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CommentApi.GetCommentsForPullRequestRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCommentsForPullRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCommentsForPullRequest` | `xAmzTargetGetCommentsForPullRequestSchema` | `src/models/xamz-target-get-comments-for-pull-request.ts` |

### updateComment

- **Signature**: `updateComment(request: CommentApi.UpdateCommentRequest, options?: RequestOptions): ApiPromise<undefined, CommentApi.UpdateCommentError>`
- **Wire**: `POST /#UpdateComment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `CommentApi.UpdateCommentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CommentApi.UpdateCommentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateComment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateComment` | `xAmzTargetUpdateCommentSchema` | `src/models/xamz-target-update-comment.ts` |

