<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 44 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-codecommit`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPullRequestApprovalRule

- **Signature**: `createPullRequestApprovalRule(request: Operations.CreatePullRequestApprovalRuleRequest, options?: RequestOptions): ApiPromise<undefined, Operations.CreatePullRequestApprovalRuleError>`
- **Wire**: `POST /#CreatePullRequestApprovalRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.CreatePullRequestApprovalRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreatePullRequestApprovalRuleRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreatePullRequestApprovalRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreatePullRequestApprovalRule` | `xAmzTargetCreatePullRequestApprovalRuleSchema` | `src/models/xamz-target-create-pull-request-approval-rule.ts` |

### createUnreferencedMergeCommit

- **Signature**: `createUnreferencedMergeCommit(request: Operations.CreateUnreferencedMergeCommitRequest, options?: RequestOptions): ApiPromise<undefined, Operations.CreateUnreferencedMergeCommitError>`
- **Wire**: `POST /#CreateUnreferencedMergeCommit`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.CreateUnreferencedMergeCommitError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateUnreferencedMergeCommitRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateUnreferencedMergeCommit` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateUnreferencedMergeCommit` | `xAmzTargetCreateUnreferencedMergeCommitSchema` | `src/models/xamz-target-create-unreferenced-merge-commit.ts` |

### deleteCommentContent

- **Signature**: `deleteCommentContent(request: Operations.DeleteCommentContentRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DeleteCommentContentError>`
- **Wire**: `POST /#DeleteCommentContent`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.DeleteCommentContentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteCommentContentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteCommentContent` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteCommentContent` | `xAmzTargetDeleteCommentContentSchema` | `src/models/xamz-target-delete-comment-content.ts` |

### deletePullRequestApprovalRule

- **Signature**: `deletePullRequestApprovalRule(request: Operations.DeletePullRequestApprovalRuleRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DeletePullRequestApprovalRuleError>`
- **Wire**: `POST /#DeletePullRequestApprovalRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.DeletePullRequestApprovalRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeletePullRequestApprovalRuleRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeletePullRequestApprovalRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeletePullRequestApprovalRule` | `xAmzTargetDeletePullRequestApprovalRuleSchema` | `src/models/xamz-target-delete-pull-request-approval-rule.ts` |

### describePullRequestEvents

- **Signature**: `describePullRequestEvents(request: Operations.DescribePullRequestEventsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribePullRequestEventsError>`
- **Wire**: `POST /#DescribePullRequestEvents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.DescribePullRequestEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribePullRequestEventsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribePullRequestEvents` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribePullRequestEvents` | `xAmzTargetDescribePullRequestEventsSchema` | `src/models/xamz-target-describe-pull-request-events.ts` |

### evaluatePullRequestApprovalRules

- **Signature**: `evaluatePullRequestApprovalRules(request: Operations.EvaluatePullRequestApprovalRulesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.EvaluatePullRequestApprovalRulesError>`
- **Wire**: `POST /#EvaluatePullRequestApprovalRules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.EvaluatePullRequestApprovalRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.EvaluatePullRequestApprovalRulesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCodeCommitOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCodeCommitOperationsApi` | `xAmzTargetAwsCodeCommitOperationsApiSchema` | `src/models/xamz-target-aws-code-commit-operations-api.ts` |

### getBlob

- **Signature**: `getBlob(request: Operations.GetBlobRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetBlobError>`
- **Wire**: `POST /#GetBlob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.GetBlobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetBlobRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetBlob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetBlob` | `xAmzTargetGetBlobSchema` | `src/models/xamz-target-get-blob.ts` |

### getBlobDifferences

- **Signature**: `getBlobDifferences(request: Operations.GetBlobDifferencesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetBlobDifferencesError>`
- **Wire**: `POST /#GetBlobDifferences`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.GetBlobDifferencesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetBlobDifferencesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetBlobDifferences` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetBlobDifferences` | `xAmzTargetGetBlobDifferencesSchema` | `src/models/xamz-target-get-blob-differences.ts` |

### getCommentReactions

- **Signature**: `getCommentReactions(request: Operations.GetCommentReactionsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetCommentReactionsError>`
- **Wire**: `POST /#GetCommentReactions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.GetCommentReactionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCommentReactionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCommentReactions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCommentReactions` | `xAmzTargetGetCommentReactionsSchema` | `src/models/xamz-target-get-comment-reactions.ts` |

### getDifferences

- **Signature**: `getDifferences(request: Operations.GetDifferencesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetDifferencesError>`
- **Wire**: `POST /#GetDifferences`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.GetDifferencesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetDifferencesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDifferences` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDifferences` | `xAmzTargetGetDifferencesSchema` | `src/models/xamz-target-get-differences.ts` |

### getFolder

- **Signature**: `getFolder(request: Operations.GetFolderRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetFolderError>`
- **Wire**: `POST /#GetFolder`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.GetFolderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetFolderRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetFolder` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetFolder` | `xAmzTargetGetFolderSchema` | `src/models/xamz-target-get-folder.ts` |

### getMergeCommit

- **Signature**: `getMergeCommit(request: Operations.GetMergeCommitRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetMergeCommitError>`
- **Wire**: `POST /#GetMergeCommit`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.GetMergeCommitError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetMergeCommitRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetMergeCommit` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetMergeCommit` | `xAmzTargetGetMergeCommitSchema` | `src/models/xamz-target-get-merge-commit.ts` |

### getMergeOptions

- **Signature**: `getMergeOptions(request: Operations.GetMergeOptionsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetMergeOptionsError>`
- **Wire**: `POST /#GetMergeOptions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.GetMergeOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetMergeOptionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetMergeOptions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetMergeOptions` | `xAmzTargetGetMergeOptionsSchema` | `src/models/xamz-target-get-merge-options.ts` |

### getPullRequestApprovalStates

- **Signature**: `getPullRequestApprovalStates(request: Operations.GetPullRequestApprovalStatesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetPullRequestApprovalStatesError>`
- **Wire**: `POST /#GetPullRequestApprovalStates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.GetPullRequestApprovalStatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPullRequestApprovalStatesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetPullRequestApprovalStates` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetPullRequestApprovalStates` | `xAmzTargetGetPullRequestApprovalStatesSchema` | `src/models/xamz-target-get-pull-request-approval-states.ts` |

### getPullRequestOverrideState

- **Signature**: `getPullRequestOverrideState(request: Operations.GetPullRequestOverrideStateRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetPullRequestOverrideStateError>`
- **Wire**: `POST /#GetPullRequestOverrideState`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.GetPullRequestOverrideStateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPullRequestOverrideStateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetPullRequestOverrideState` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetPullRequestOverrideState` | `xAmzTargetGetPullRequestOverrideStateSchema` | `src/models/xamz-target-get-pull-request-override-state.ts` |

### listAssociatedApprovalRuleTemplatesForRepository

- **Signature**: `listAssociatedApprovalRuleTemplatesForRepository(request: Operations.ListAssociatedApprovalRuleTemplatesForRepositoryRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListAssociatedApprovalRuleTemplatesForRepositoryError>`
- **Wire**: `POST /#ListAssociatedApprovalRuleTemplatesForRepository`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.ListAssociatedApprovalRuleTemplatesForRepositoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAssociatedApprovalRuleTemplatesForRepositoryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAssociatedApprovalRuleTemplatesForRepository` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAssociatedApprovalRuleTemplatesForRepository` | `xAmzTargetListAssociatedApprovalRuleTemplatesForRepositorySchema` | `src/models/xamz-target-list-associated-approval-rule-templates-for-repository.ts` |

### listBranches

- **Signature**: `listBranches(request: Operations.ListBranchesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListBranchesError>`
- **Wire**: `POST /#ListBranches`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.ListBranchesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListBranchesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListBranches` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListBranches` | `xAmzTargetListBranchesSchema` | `src/models/xamz-target-list-branches.ts` |

### listFileCommitHistory

- **Signature**: `listFileCommitHistory(request: Operations.ListFileCommitHistoryRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListFileCommitHistoryError>`
- **Wire**: `POST /#ListFileCommitHistory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.ListFileCommitHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListFileCommitHistoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListFileCommitHistory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListFileCommitHistory` | `xAmzTargetListFileCommitHistorySchema` | `src/models/xamz-target-list-file-commit-history.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: Operations.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListTagsForResourceError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTagsForResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### mergeBranchesByFastForward

- **Signature**: `mergeBranchesByFastForward(request: Operations.MergeBranchesByFastForwardRequest, options?: RequestOptions): ApiPromise<undefined, Operations.MergeBranchesByFastForwardError>`
- **Wire**: `POST /#MergeBranchesByFastForward`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.MergeBranchesByFastForwardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.MergeBranchesByFastForwardRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetMergeBranchesByFastForward` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetMergeBranchesByFastForward` | `xAmzTargetMergeBranchesByFastForwardSchema` | `src/models/xamz-target-merge-branches-by-fast-forward.ts` |

### mergeBranchesBySquash

- **Signature**: `mergeBranchesBySquash(request: Operations.MergeBranchesBySquashRequest, options?: RequestOptions): ApiPromise<undefined, Operations.MergeBranchesBySquashError>`
- **Wire**: `POST /#MergeBranchesBySquash`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.MergeBranchesBySquashError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.MergeBranchesBySquashRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetMergeBranchesBySquash` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetMergeBranchesBySquash` | `xAmzTargetMergeBranchesBySquashSchema` | `src/models/xamz-target-merge-branches-by-squash.ts` |

### mergeBranchesByThreeWay

- **Signature**: `mergeBranchesByThreeWay(request: Operations.MergeBranchesByThreeWayRequest, options?: RequestOptions): ApiPromise<undefined, Operations.MergeBranchesByThreeWayError>`
- **Wire**: `POST /#MergeBranchesByThreeWay`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.MergeBranchesByThreeWayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.MergeBranchesByThreeWayRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetMergeBranchesByThreeWay` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetMergeBranchesByThreeWay` | `xAmzTargetMergeBranchesByThreeWaySchema` | `src/models/xamz-target-merge-branches-by-three-way.ts` |

### mergePullRequestByFastForward

- **Signature**: `mergePullRequestByFastForward(request: Operations.MergePullRequestByFastForwardRequest, options?: RequestOptions): ApiPromise<undefined, Operations.MergePullRequestByFastForwardError>`
- **Wire**: `POST /#MergePullRequestByFastForward`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.MergePullRequestByFastForwardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.MergePullRequestByFastForwardRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetMergePullRequestByFastForward` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetMergePullRequestByFastForward` | `xAmzTargetMergePullRequestByFastForwardSchema` | `src/models/xamz-target-merge-pull-request-by-fast-forward.ts` |

### mergePullRequestBySquash

- **Signature**: `mergePullRequestBySquash(request: Operations.MergePullRequestBySquashRequest, options?: RequestOptions): ApiPromise<undefined, Operations.MergePullRequestBySquashError>`
- **Wire**: `POST /#MergePullRequestBySquash`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.MergePullRequestBySquashError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.MergePullRequestBySquashRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetMergePullRequestBySquash` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetMergePullRequestBySquash` | `xAmzTargetMergePullRequestBySquashSchema` | `src/models/xamz-target-merge-pull-request-by-squash.ts` |

### mergePullRequestByThreeWay

- **Signature**: `mergePullRequestByThreeWay(request: Operations.MergePullRequestByThreeWayRequest, options?: RequestOptions): ApiPromise<undefined, Operations.MergePullRequestByThreeWayError>`
- **Wire**: `POST /#MergePullRequestByThreeWay`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.MergePullRequestByThreeWayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.MergePullRequestByThreeWayRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetMergePullRequestByThreeWay` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetMergePullRequestByThreeWay` | `xAmzTargetMergePullRequestByThreeWaySchema` | `src/models/xamz-target-merge-pull-request-by-three-way.ts` |

### overridePullRequestApprovalRules

- **Signature**: `overridePullRequestApprovalRules(request: Operations.OverridePullRequestApprovalRulesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.OverridePullRequestApprovalRulesError>`
- **Wire**: `POST /#OverridePullRequestApprovalRules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.OverridePullRequestApprovalRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.OverridePullRequestApprovalRulesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetOverridePullRequestApprovalRules` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetOverridePullRequestApprovalRules` | `xAmzTargetOverridePullRequestApprovalRulesSchema` | `src/models/xamz-target-override-pull-request-approval-rules.ts` |

### postCommentForComparedCommit

- **Signature**: `postCommentForComparedCommit(request: Operations.PostCommentForComparedCommitRequest, options?: RequestOptions): ApiPromise<undefined, Operations.PostCommentForComparedCommitError>`
- **Wire**: `POST /#PostCommentForComparedCommit`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.PostCommentForComparedCommitError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PostCommentForComparedCommitRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPostCommentForComparedCommit` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPostCommentForComparedCommit` | `xAmzTargetPostCommentForComparedCommitSchema` | `src/models/xamz-target-post-comment-for-compared-commit.ts` |

### postCommentForPullRequest

- **Signature**: `postCommentForPullRequest(request: Operations.PostCommentForPullRequestRequest, options?: RequestOptions): ApiPromise<undefined, Operations.PostCommentForPullRequestError>`
- **Wire**: `POST /#PostCommentForPullRequest`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.PostCommentForPullRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PostCommentForPullRequestRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPostCommentForPullRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPostCommentForPullRequest` | `xAmzTargetPostCommentForPullRequestSchema` | `src/models/xamz-target-post-comment-for-pull-request.ts` |

### postCommentReply

- **Signature**: `postCommentReply(request: Operations.PostCommentReplyRequest, options?: RequestOptions): ApiPromise<undefined, Operations.PostCommentReplyError>`
- **Wire**: `POST /#PostCommentReply`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.PostCommentReplyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PostCommentReplyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPostCommentReply` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPostCommentReply` | `xAmzTargetPostCommentReplySchema` | `src/models/xamz-target-post-comment-reply.ts` |

### putCommentReaction

- **Signature**: `putCommentReaction(request: Operations.PutCommentReactionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.PutCommentReactionError>`
- **Wire**: `POST /#PutCommentReaction`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.PutCommentReactionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutCommentReactionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutCommentReaction` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutCommentReaction` | `xAmzTargetPutCommentReactionSchema` | `src/models/xamz-target-put-comment-reaction.ts` |

### tagResource

- **Signature**: `tagResource(request: Operations.TagResourceRequest, options?: RequestOptions): ApiPromise<undefined, Operations.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource

- **Signature**: `untagResource(request: Operations.UntagResourceRequest, options?: RequestOptions): ApiPromise<undefined, Operations.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### updateApprovalRuleTemplateContent

- **Signature**: `updateApprovalRuleTemplateContent(request: Operations.UpdateApprovalRuleTemplateContentRequest, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateApprovalRuleTemplateContentError>`
- **Wire**: `POST /#UpdateApprovalRuleTemplateContent`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.UpdateApprovalRuleTemplateContentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateApprovalRuleTemplateContentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateApprovalRuleTemplateContent` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateApprovalRuleTemplateContent` | `xAmzTargetUpdateApprovalRuleTemplateContentSchema` | `src/models/xamz-target-update-approval-rule-template-content.ts` |

### updateApprovalRuleTemplateDescription

- **Signature**: `updateApprovalRuleTemplateDescription(request: Operations.UpdateApprovalRuleTemplateDescriptionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateApprovalRuleTemplateDescriptionError>`
- **Wire**: `POST /#UpdateApprovalRuleTemplateDescription`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.UpdateApprovalRuleTemplateDescriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateApprovalRuleTemplateDescriptionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateApprovalRuleTemplateDescription` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateApprovalRuleTemplateDescription` | `xAmzTargetUpdateApprovalRuleTemplateDescriptionSchema` | `src/models/xamz-target-update-approval-rule-template-description.ts` |

### updateApprovalRuleTemplateName

- **Signature**: `updateApprovalRuleTemplateName(request: Operations.UpdateApprovalRuleTemplateNameRequest, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateApprovalRuleTemplateNameError>`
- **Wire**: `POST /#UpdateApprovalRuleTemplateName`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.UpdateApprovalRuleTemplateNameError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateApprovalRuleTemplateNameRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateApprovalRuleTemplateName` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateApprovalRuleTemplateName` | `xAmzTargetUpdateApprovalRuleTemplateNameSchema` | `src/models/xamz-target-update-approval-rule-template-name.ts` |

### updateDefaultBranch

- **Signature**: `updateDefaultBranch(request: Operations.UpdateDefaultBranchRequest, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateDefaultBranchError>`
- **Wire**: `POST /#UpdateDefaultBranch`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.UpdateDefaultBranchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateDefaultBranchRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDefaultBranch` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDefaultBranch` | `xAmzTargetUpdateDefaultBranchSchema` | `src/models/xamz-target-update-default-branch.ts` |

### updatePullRequestApprovalRuleContent

- **Signature**: `updatePullRequestApprovalRuleContent(request: Operations.UpdatePullRequestApprovalRuleContentRequest, options?: RequestOptions): ApiPromise<undefined, Operations.UpdatePullRequestApprovalRuleContentError>`
- **Wire**: `POST /#UpdatePullRequestApprovalRuleContent`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.UpdatePullRequestApprovalRuleContentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdatePullRequestApprovalRuleContentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdatePullRequestApprovalRuleContent` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdatePullRequestApprovalRuleContent` | `xAmzTargetUpdatePullRequestApprovalRuleContentSchema` | `src/models/xamz-target-update-pull-request-approval-rule-content.ts` |

### updatePullRequestApprovalState

- **Signature**: `updatePullRequestApprovalState(request: Operations.UpdatePullRequestApprovalStateRequest, options?: RequestOptions): ApiPromise<undefined, Operations.UpdatePullRequestApprovalStateError>`
- **Wire**: `POST /#UpdatePullRequestApprovalState`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.UpdatePullRequestApprovalStateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdatePullRequestApprovalStateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdatePullRequestApprovalState` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdatePullRequestApprovalState` | `xAmzTargetUpdatePullRequestApprovalStateSchema` | `src/models/xamz-target-update-pull-request-approval-state.ts` |

### updatePullRequestDescription

- **Signature**: `updatePullRequestDescription(request: Operations.UpdatePullRequestDescriptionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.UpdatePullRequestDescriptionError>`
- **Wire**: `POST /#UpdatePullRequestDescription`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.UpdatePullRequestDescriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdatePullRequestDescriptionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdatePullRequestDescription` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdatePullRequestDescription` | `xAmzTargetUpdatePullRequestDescriptionSchema` | `src/models/xamz-target-update-pull-request-description.ts` |

### updatePullRequestStatus

- **Signature**: `updatePullRequestStatus(request: Operations.UpdatePullRequestStatusRequest, options?: RequestOptions): ApiPromise<undefined, Operations.UpdatePullRequestStatusError>`
- **Wire**: `POST /#UpdatePullRequestStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.UpdatePullRequestStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdatePullRequestStatusRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdatePullRequestStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdatePullRequestStatus` | `xAmzTargetUpdatePullRequestStatusSchema` | `src/models/xamz-target-update-pull-request-status.ts` |

### updatePullRequestTitle

- **Signature**: `updatePullRequestTitle(request: Operations.UpdatePullRequestTitleRequest, options?: RequestOptions): ApiPromise<undefined, Operations.UpdatePullRequestTitleError>`
- **Wire**: `POST /#UpdatePullRequestTitle`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.UpdatePullRequestTitleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdatePullRequestTitleRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdatePullRequestTitle` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdatePullRequestTitle` | `xAmzTargetUpdatePullRequestTitleSchema` | `src/models/xamz-target-update-pull-request-title.ts` |

### updateRepositoryDescription

- **Signature**: `updateRepositoryDescription(request: Operations.UpdateRepositoryDescriptionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateRepositoryDescriptionError>`
- **Wire**: `POST /#UpdateRepositoryDescription`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.UpdateRepositoryDescriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateRepositoryDescriptionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateRepositoryDescription` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateRepositoryDescription` | `xAmzTargetUpdateRepositoryDescriptionSchema` | `src/models/xamz-target-update-repository-description.ts` |

### updateRepositoryEncryptionKey

- **Signature**: `updateRepositoryEncryptionKey(request: Operations.UpdateRepositoryEncryptionKeyRequest, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateRepositoryEncryptionKeyError>`
- **Wire**: `POST /#UpdateRepositoryEncryptionKey`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.UpdateRepositoryEncryptionKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateRepositoryEncryptionKeyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateRepositoryEncryptionKey` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateRepositoryEncryptionKey` | `xAmzTargetUpdateRepositoryEncryptionKeySchema` | `src/models/xamz-target-update-repository-encryption-key.ts` |

### updateRepositoryName

- **Signature**: `updateRepositoryName(request: Operations.UpdateRepositoryNameRequest, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateRepositoryNameError>`
- **Wire**: `POST /#UpdateRepositoryName`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCodecommitError` with `kind: "api"`, an instance of `Operations.UpdateRepositoryNameError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateRepositoryNameRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateRepositoryName` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateRepositoryName` | `xAmzTargetUpdateRepositoryNameSchema` | `src/models/xamz-target-update-repository-name.ts` |

