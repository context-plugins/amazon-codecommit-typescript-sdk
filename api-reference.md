# Reference

> Source: [AmazonCodecommitClient](src/client.ts)

## ApprovalRuleTemplateApi

> Source: [ApprovalRuleTemplateApi](src/resources/approval-rule-template-api.ts)

<details>
<summary><code>associateApprovalRuleTemplateWithRepository(request: ApprovalRuleTemplateApi.AssociateApprovalRuleTemplateWithRepositoryRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApprovalRuleTemplateApi.AssociateApprovalRuleTemplateWithRepositoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an association between an approval rule template and a specified repository. Then, the next time a pull request is created in the repository where the destination reference (if specified) matches the destination reference (branch) for the pull request, an approval rule that matches the template conditions is automatically created for that pull request. If no destination references are specified in the template, an approval rule that matches the template contents is created for all pull requests in that repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.approvalRuleTemplateApi.associateApprovalRuleTemplateWithRepository({
    xAmzTarget: XAmzTarget.CodeCommit20150413AssociateApprovalRuleTemplateWithRepository,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApprovalRuleTemplateApi.AssociateApprovalRuleTemplateWithRepositoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.approvalRuleTemplateApi
  .associateApprovalRuleTemplateWithRepository({
    xAmzTarget: XAmzTarget.CodeCommit20150413AssociateApprovalRuleTemplateWithRepository,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.approvalRuleTemplateApi.associateApprovalRuleTemplateWithRepository(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApprovalRuleTemplateApi.AssociateApprovalRuleTemplateWithRepositoryError](src/resources/approval-rule-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.approvalRuleTemplateApi.associateApprovalRuleTemplateWithRepository(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApprovalRuleTemplateApi.AssociateApprovalRuleTemplateWithRepositoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchAssociateApprovalRuleTemplateWithRepositories(request: ApprovalRuleTemplateApi.BatchAssociateApprovalRuleTemplateWithRepositoriesRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApprovalRuleTemplateApi.BatchAssociateApprovalRuleTemplateWithRepositoriesApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an association between an approval rule template and one or more specified repositories.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.approvalRuleTemplateApi.batchAssociateApprovalRuleTemplateWithRepositories({
    xAmzTarget:
      XAmzTargetBatchAssociateApprovalRuleTemplateWithRepositories.CodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositories,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApprovalRuleTemplateApi.BatchAssociateApprovalRuleTemplateWithRepositoriesApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.approvalRuleTemplateApi
  .batchAssociateApprovalRuleTemplateWithRepositories({
    xAmzTarget:
      XAmzTargetBatchAssociateApprovalRuleTemplateWithRepositories.CodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositories,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchAssociateApprovalRuleTemplateWithRepositories](src/models/xamz-target-batch-associate-approval-rule-template-with-repositories.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.approvalRuleTemplateApi.batchAssociateApprovalRuleTemplateWithRepositories(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApprovalRuleTemplateApi.BatchAssociateApprovalRuleTemplateWithRepositoriesApiError](src/resources/approval-rule-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.approvalRuleTemplateApi.batchAssociateApprovalRuleTemplateWithRepositories(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApprovalRuleTemplateApi.BatchAssociateApprovalRuleTemplateWithRepositoriesApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDisassociateApprovalRuleTemplateFromRepositories(request: ApprovalRuleTemplateApi.BatchDisassociateApprovalRuleTemplateFromRepositoriesRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApprovalRuleTemplateApi.BatchDisassociateApprovalRuleTemplateFromRepositoriesApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the association between an approval rule template and one or more specified repositories.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.approvalRuleTemplateApi.batchDisassociateApprovalRuleTemplateFromRepositories({
    xAmzTarget:
      XAmzTargetBatchDisassociateApprovalRuleTemplateFromRepositories.CodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositories,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApprovalRuleTemplateApi.BatchDisassociateApprovalRuleTemplateFromRepositoriesApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.approvalRuleTemplateApi
  .batchDisassociateApprovalRuleTemplateFromRepositories({
    xAmzTarget:
      XAmzTargetBatchDisassociateApprovalRuleTemplateFromRepositories.CodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositories,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchDisassociateApprovalRuleTemplateFromRepositories](src/models/xamz-target-batch-disassociate-approval-rule-template-from-repositories.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.approvalRuleTemplateApi.batchDisassociateApprovalRuleTemplateFromRepositories(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApprovalRuleTemplateApi.BatchDisassociateApprovalRuleTemplateFromRepositoriesApiError](src/resources/approval-rule-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.approvalRuleTemplateApi.batchDisassociateApprovalRuleTemplateFromRepositories(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApprovalRuleTemplateApi.BatchDisassociateApprovalRuleTemplateFromRepositoriesApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createApprovalRuleTemplate(request: ApprovalRuleTemplateApi.CreateApprovalRuleTemplateRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApprovalRuleTemplateApi.CreateApprovalRuleTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a template for approval rules that can then be associated with one or more repositories in your Amazon Web Services account. When you associate a template with a repository, CodeCommit creates an approval rule that matches the conditions of the template for all pull requests that meet the conditions of the template. For more information, see AssociateApprovalRuleTemplateWithRepository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.approvalRuleTemplateApi.createApprovalRuleTemplate({
    xAmzTarget: XAmzTargetCreateApprovalRuleTemplate.CodeCommit20150413CreateApprovalRuleTemplate,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApprovalRuleTemplateApi.CreateApprovalRuleTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.approvalRuleTemplateApi
  .createApprovalRuleTemplate({
    xAmzTarget: XAmzTargetCreateApprovalRuleTemplate.CodeCommit20150413CreateApprovalRuleTemplate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateApprovalRuleTemplate](src/models/xamz-target-create-approval-rule-template.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.approvalRuleTemplateApi.createApprovalRuleTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApprovalRuleTemplateApi.CreateApprovalRuleTemplateError](src/resources/approval-rule-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.approvalRuleTemplateApi.createApprovalRuleTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApprovalRuleTemplateApi.CreateApprovalRuleTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteApprovalRuleTemplate(request: ApprovalRuleTemplateApi.DeleteApprovalRuleTemplateRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApprovalRuleTemplateApi.DeleteApprovalRuleTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specified approval rule template. Deleting a template does not remove approval rules on pull requests already created with the template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.approvalRuleTemplateApi.deleteApprovalRuleTemplate({
    xAmzTarget: XAmzTargetDeleteApprovalRuleTemplate.CodeCommit20150413DeleteApprovalRuleTemplate,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApprovalRuleTemplateApi.DeleteApprovalRuleTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.approvalRuleTemplateApi
  .deleteApprovalRuleTemplate({
    xAmzTarget: XAmzTargetDeleteApprovalRuleTemplate.CodeCommit20150413DeleteApprovalRuleTemplate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteApprovalRuleTemplate](src/models/xamz-target-delete-approval-rule-template.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.approvalRuleTemplateApi.deleteApprovalRuleTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApprovalRuleTemplateApi.DeleteApprovalRuleTemplateError](src/resources/approval-rule-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.approvalRuleTemplateApi.deleteApprovalRuleTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApprovalRuleTemplateApi.DeleteApprovalRuleTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateApprovalRuleTemplateFromRepository(request: ApprovalRuleTemplateApi.DisassociateApprovalRuleTemplateFromRepositoryRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApprovalRuleTemplateApi.DisassociateApprovalRuleTemplateFromRepositoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the association between a template and a repository so that approval rules based on the template are not automatically created when pull requests are created in the specified repository. This does not delete any approval rules previously created for pull requests through the template association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.approvalRuleTemplateApi.disassociateApprovalRuleTemplateFromRepository({
    xAmzTarget:
      XAmzTargetDisassociateApprovalRuleTemplateFromRepository.CodeCommit20150413DisassociateApprovalRuleTemplateFromRepository,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApprovalRuleTemplateApi.DisassociateApprovalRuleTemplateFromRepositoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.approvalRuleTemplateApi
  .disassociateApprovalRuleTemplateFromRepository({
    xAmzTarget:
      XAmzTargetDisassociateApprovalRuleTemplateFromRepository.CodeCommit20150413DisassociateApprovalRuleTemplateFromRepository,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisassociateApprovalRuleTemplateFromRepository](src/models/xamz-target-disassociate-approval-rule-template-from-repository.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.approvalRuleTemplateApi.disassociateApprovalRuleTemplateFromRepository(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApprovalRuleTemplateApi.DisassociateApprovalRuleTemplateFromRepositoryError](src/resources/approval-rule-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.approvalRuleTemplateApi.disassociateApprovalRuleTemplateFromRepository(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApprovalRuleTemplateApi.DisassociateApprovalRuleTemplateFromRepositoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApprovalRuleTemplate(request: ApprovalRuleTemplateApi.GetApprovalRuleTemplateRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApprovalRuleTemplateApi.GetApprovalRuleTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a specified approval rule template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.approvalRuleTemplateApi.getApprovalRuleTemplate({
    xAmzTarget: XAmzTargetGetApprovalRuleTemplate.CodeCommit20150413GetApprovalRuleTemplate,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApprovalRuleTemplateApi.GetApprovalRuleTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.approvalRuleTemplateApi
  .getApprovalRuleTemplate({
    xAmzTarget: XAmzTargetGetApprovalRuleTemplate.CodeCommit20150413GetApprovalRuleTemplate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetApprovalRuleTemplate](src/models/xamz-target-get-approval-rule-template.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.approvalRuleTemplateApi.getApprovalRuleTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApprovalRuleTemplateApi.GetApprovalRuleTemplateError](src/resources/approval-rule-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.approvalRuleTemplateApi.getApprovalRuleTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApprovalRuleTemplateApi.GetApprovalRuleTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listApprovalRuleTemplates(request: ApprovalRuleTemplateApi.ListApprovalRuleTemplatesRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApprovalRuleTemplateApi.ListApprovalRuleTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all approval rule templates in the specified Amazon Web Services Region in your Amazon Web Services account. If an Amazon Web Services Region is not specified, the Amazon Web Services Region where you are signed in is used.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.approvalRuleTemplateApi.listApprovalRuleTemplates({
    xAmzTarget: XAmzTargetListApprovalRuleTemplates.CodeCommit20150413ListApprovalRuleTemplates,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApprovalRuleTemplateApi.ListApprovalRuleTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.approvalRuleTemplateApi
  .listApprovalRuleTemplates({
    xAmzTarget: XAmzTargetListApprovalRuleTemplates.CodeCommit20150413ListApprovalRuleTemplates,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListApprovalRuleTemplates](src/models/xamz-target-list-approval-rule-templates.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.approvalRuleTemplateApi.listApprovalRuleTemplates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApprovalRuleTemplateApi.ListApprovalRuleTemplatesError](src/resources/approval-rule-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.approvalRuleTemplateApi.listApprovalRuleTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApprovalRuleTemplateApi.ListApprovalRuleTemplatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Branch

> Source: [Branch](src/resources/branch.ts)

<details>
<summary><code>createBranch(request: Branch.CreateBranchRequest, options?: RequestOptions): ApiPromise&lt;undefined, Branch.CreateBranchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a branch in a repository and points the branch to a commit. Calling the create branch operation does not set a repository's default branch. To do this, call the update default branch operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.branch.createBranch({
    xAmzTarget: XAmzTargetAwsCodeCommitBranchApi.CodeCommit20150413CreateBranch,
  });
} catch (err) {
  // TODO: Handle 'err' of type Branch.CreateBranchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.branch
  .createBranch({ xAmzTarget: XAmzTargetAwsCodeCommitBranchApi.CodeCommit20150413CreateBranch })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCodeCommitBranchApi](src/models/xamz-target-aws-code-commit-branch-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.branch.createBranch(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Branch.CreateBranchError](src/resources/branch.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.branch.createBranch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Branch.CreateBranchError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBranch(request: Branch.DeleteBranchRequest, options?: RequestOptions): ApiPromise&lt;undefined, Branch.DeleteBranchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a branch from a repository, unless that branch is the default branch for the repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.branch.deleteBranch({ xAmzTarget: XAmzTargetDeleteBranch.CodeCommit20150413DeleteBranch });
} catch (err) {
  // TODO: Handle 'err' of type Branch.DeleteBranchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.branch
  .deleteBranch({ xAmzTarget: XAmzTargetDeleteBranch.CodeCommit20150413DeleteBranch })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteBranch](src/models/xamz-target-delete-branch.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.branch.deleteBranch(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Branch.DeleteBranchError](src/resources/branch.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.branch.deleteBranch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Branch.DeleteBranchError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBranch(request: Branch.GetBranchRequest, options?: RequestOptions): ApiPromise&lt;undefined, Branch.GetBranchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a repository branch, including its name and the last commit ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.branch.getBranch({ xAmzTarget: XAmzTargetGetBranch.CodeCommit20150413GetBranch });
} catch (err) {
  // TODO: Handle 'err' of type Branch.GetBranchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.branch
  .getBranch({ xAmzTarget: XAmzTargetGetBranch.CodeCommit20150413GetBranch })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetBranch](src/models/xamz-target-get-branch.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.branch.getBranch(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Branch.GetBranchError](src/resources/branch.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.branch.getBranch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Branch.GetBranchError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CommentApi

> Source: [CommentApi](src/resources/comment-api.ts)

<details>
<summary><code>getComment(request: CommentApi.GetCommentRequest, options?: RequestOptions): ApiPromise&lt;undefined, CommentApi.GetCommentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the content of a comment made on a change, file, or commit in a repository. Reaction counts might include numbers from user identities who were deleted after the reaction was made. For a count of reactions from active identities, use GetCommentReactions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.commentApi.getComment({
    xAmzTarget: XAmzTargetAwsCodeCommitCommentApi.CodeCommit20150413GetComment,
  });
} catch (err) {
  // TODO: Handle 'err' of type CommentApi.GetCommentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.commentApi
  .getComment({ xAmzTarget: XAmzTargetAwsCodeCommitCommentApi.CodeCommit20150413GetComment })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCodeCommitCommentApi](src/models/xamz-target-aws-code-commit-comment-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.commentApi.getComment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CommentApi.GetCommentError](src/resources/comment-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.commentApi.getComment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CommentApi.GetCommentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCommentsForComparedCommit(request: CommentApi.GetCommentsForComparedCommitRequest, options?: RequestOptions): ApiPromise&lt;undefined, CommentApi.GetCommentsForComparedCommitError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about comments made on the comparison between two commits. Reaction counts might include numbers from user identities who were deleted after the reaction was made. For a count of reactions from active identities, use GetCommentReactions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.commentApi.getCommentsForComparedCommit({
    xAmzTarget: XAmzTargetGetCommentsForComparedCommit.CodeCommit20150413GetCommentsForComparedCommit,
  });
} catch (err) {
  // TODO: Handle 'err' of type CommentApi.GetCommentsForComparedCommitError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.commentApi
  .getCommentsForComparedCommit({
    xAmzTarget: XAmzTargetGetCommentsForComparedCommit.CodeCommit20150413GetCommentsForComparedCommit,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCommentsForComparedCommit](src/models/xamz-target-get-comments-for-compared-commit.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.commentApi.getCommentsForComparedCommit(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CommentApi.GetCommentsForComparedCommitError](src/resources/comment-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.commentApi.getCommentsForComparedCommit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CommentApi.GetCommentsForComparedCommitError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCommentsForPullRequest(request: CommentApi.GetCommentsForPullRequestRequest, options?: RequestOptions): ApiPromise&lt;undefined, CommentApi.GetCommentsForPullRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns comments made on a pull request. Reaction counts might include numbers from user identities who were deleted after the reaction was made. For a count of reactions from active identities, use GetCommentReactions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.commentApi.getCommentsForPullRequest({
    xAmzTarget: XAmzTargetGetCommentsForPullRequest.CodeCommit20150413GetCommentsForPullRequest,
  });
} catch (err) {
  // TODO: Handle 'err' of type CommentApi.GetCommentsForPullRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.commentApi
  .getCommentsForPullRequest({
    xAmzTarget: XAmzTargetGetCommentsForPullRequest.CodeCommit20150413GetCommentsForPullRequest,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCommentsForPullRequest](src/models/xamz-target-get-comments-for-pull-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.commentApi.getCommentsForPullRequest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CommentApi.GetCommentsForPullRequestError](src/resources/comment-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.commentApi.getCommentsForPullRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CommentApi.GetCommentsForPullRequestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateComment(request: CommentApi.UpdateCommentRequest, options?: RequestOptions): ApiPromise&lt;undefined, CommentApi.UpdateCommentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Replaces the contents of a comment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.commentApi.updateComment({
    xAmzTarget: XAmzTargetUpdateComment.CodeCommit20150413UpdateComment,
  });
} catch (err) {
  // TODO: Handle 'err' of type CommentApi.UpdateCommentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.commentApi
  .updateComment({ xAmzTarget: XAmzTargetUpdateComment.CodeCommit20150413UpdateComment })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateComment](src/models/xamz-target-update-comment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.commentApi.updateComment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CommentApi.UpdateCommentError](src/resources/comment-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.commentApi.updateComment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CommentApi.UpdateCommentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CommitApi

> Source: [CommitApi](src/resources/commit-api.ts)

<details>
<summary><code>batchGetCommits(request: CommitApi.BatchGetCommitsRequest, options?: RequestOptions): ApiPromise&lt;undefined, CommitApi.BatchGetCommitsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the contents of one or more commits in a repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.commitApi.batchGetCommits({
    xAmzTarget: XAmzTargetAwsCodeCommitCommitApi.CodeCommit20150413BatchGetCommits,
  });
} catch (err) {
  // TODO: Handle 'err' of type CommitApi.BatchGetCommitsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.commitApi
  .batchGetCommits({ xAmzTarget: XAmzTargetAwsCodeCommitCommitApi.CodeCommit20150413BatchGetCommits })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCodeCommitCommitApi](src/models/xamz-target-aws-code-commit-commit-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.commitApi.batchGetCommits(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CommitApi.BatchGetCommitsApiError](src/resources/commit-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.commitApi.batchGetCommits(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CommitApi.BatchGetCommitsApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCommit(request: CommitApi.CreateCommitRequest, options?: RequestOptions): ApiPromise&lt;undefined, CommitApi.CreateCommitError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a commit for a repository on the tip of a specified branch.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.commitApi.createCommit({ xAmzTarget: XAmzTargetCreateCommit.CodeCommit20150413CreateCommit });
} catch (err) {
  // TODO: Handle 'err' of type CommitApi.CreateCommitError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.commitApi
  .createCommit({ xAmzTarget: XAmzTargetCreateCommit.CodeCommit20150413CreateCommit })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateCommit](src/models/xamz-target-create-commit.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.commitApi.createCommit(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CommitApi.CreateCommitError](src/resources/commit-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.commitApi.createCommit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CommitApi.CreateCommitError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCommit(request: CommitApi.GetCommitRequest, options?: RequestOptions): ApiPromise&lt;undefined, CommitApi.GetCommitError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a commit, including commit message and committer information.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.commitApi.getCommit({ xAmzTarget: XAmzTargetGetCommit.CodeCommit20150413GetCommit });
} catch (err) {
  // TODO: Handle 'err' of type CommitApi.GetCommitError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.commitApi
  .getCommit({ xAmzTarget: XAmzTargetGetCommit.CodeCommit20150413GetCommit })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCommit](src/models/xamz-target-get-commit.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.commitApi.getCommit(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CommitApi.GetCommitError](src/resources/commit-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.commitApi.getCommit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CommitApi.GetCommitError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## FileApi

> Source: [FileApi](src/resources/file-api.ts)

<details>
<summary><code>deleteFile(request: FileApi.DeleteFileRequest, options?: RequestOptions): ApiPromise&lt;undefined, FileApi.DeleteFileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specified file from a specified branch. A commit is created on the branch that contains the revision. The file still exists in the commits earlier to the commit that contains the deletion.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.fileApi.deleteFile({
    xAmzTarget: XAmzTargetAwsCodeCommitFileApi.CodeCommit20150413DeleteFile,
  });
} catch (err) {
  // TODO: Handle 'err' of type FileApi.DeleteFileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fileApi
  .deleteFile({ xAmzTarget: XAmzTargetAwsCodeCommitFileApi.CodeCommit20150413DeleteFile })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCodeCommitFileApi](src/models/xamz-target-aws-code-commit-file-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fileApi.deleteFile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[FileApi.DeleteFileError](src/resources/file-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fileApi.deleteFile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, FileApi.DeleteFileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFile(request: FileApi.GetFileRequest, options?: RequestOptions): ApiPromise&lt;undefined, FileApi.GetFileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the base-64 encoded contents of a specified file and its metadata.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.fileApi.getFile({ xAmzTarget: XAmzTargetGetFile.CodeCommit20150413GetFile });
} catch (err) {
  // TODO: Handle 'err' of type FileApi.GetFileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fileApi
  .getFile({ xAmzTarget: XAmzTargetGetFile.CodeCommit20150413GetFile })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetFile](src/models/xamz-target-get-file.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fileApi.getFile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[FileApi.GetFileError](src/resources/file-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fileApi.getFile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, FileApi.GetFileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putFile(request: FileApi.PutFileRequest, options?: RequestOptions): ApiPromise&lt;undefined, FileApi.PutFileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or updates a file in a branch in an CodeCommit repository, and generates a commit for the addition in the specified branch.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.fileApi.putFile({ xAmzTarget: XAmzTargetPutFile.CodeCommit20150413PutFile });
} catch (err) {
  // TODO: Handle 'err' of type FileApi.PutFileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.fileApi
  .putFile({ xAmzTarget: XAmzTargetPutFile.CodeCommit20150413PutFile })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutFile](src/models/xamz-target-put-file.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.fileApi.putFile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[FileApi.PutFileError](src/resources/file-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.fileApi.putFile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, FileApi.PutFileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MergeConflict

> Source: [MergeConflict](src/resources/merge-conflict.ts)

<details>
<summary><code>batchDescribeMergeConflicts(request: MergeConflict.BatchDescribeMergeConflictsRequest, options?: RequestOptions): ApiPromise&lt;undefined, MergeConflict.BatchDescribeMergeConflictsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about one or more merge conflicts in the attempted merge of two commit specifiers using the squash or three-way merge strategy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.mergeConflict.batchDescribeMergeConflicts({
    xAmzTarget: XAmzTargetAwsCodeCommitMergeConflictApi.CodeCommit20150413BatchDescribeMergeConflicts,
  });
} catch (err) {
  // TODO: Handle 'err' of type MergeConflict.BatchDescribeMergeConflictsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mergeConflict
  .batchDescribeMergeConflicts({
    xAmzTarget: XAmzTargetAwsCodeCommitMergeConflictApi.CodeCommit20150413BatchDescribeMergeConflicts,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCodeCommitMergeConflictApi](src/models/xamz-target-aws-code-commit-merge-conflict-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mergeConflict.batchDescribeMergeConflicts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MergeConflict.BatchDescribeMergeConflictsApiError](src/resources/merge-conflict.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mergeConflict.batchDescribeMergeConflicts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MergeConflict.BatchDescribeMergeConflictsApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMergeConflicts(request: MergeConflict.DescribeMergeConflictsRequest, options?: RequestOptions): ApiPromise&lt;undefined, MergeConflict.DescribeMergeConflictsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about one or more merge conflicts in the attempted merge of two commit specifiers using the squash or three-way merge strategy. If the merge option for the attempted merge is specified as FAST_FORWARD_MERGE, an exception is thrown.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.mergeConflict.describeMergeConflicts({
    xAmzTarget: XAmzTargetDescribeMergeConflicts.CodeCommit20150413DescribeMergeConflicts,
  });
} catch (err) {
  // TODO: Handle 'err' of type MergeConflict.DescribeMergeConflictsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mergeConflict
  .describeMergeConflicts({
    xAmzTarget: XAmzTargetDescribeMergeConflicts.CodeCommit20150413DescribeMergeConflicts,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeMergeConflicts](src/models/xamz-target-describe-merge-conflicts.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mergeConflict.describeMergeConflicts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MergeConflict.DescribeMergeConflictsError](src/resources/merge-conflict.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mergeConflict.describeMergeConflicts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MergeConflict.DescribeMergeConflictsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMergeConflicts(request: MergeConflict.GetMergeConflictsRequest, options?: RequestOptions): ApiPromise&lt;undefined, MergeConflict.GetMergeConflictsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about merge conflicts between the before and after commit IDs for a pull request in a repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.mergeConflict.getMergeConflicts({
    xAmzTarget: XAmzTargetGetMergeConflicts.CodeCommit20150413GetMergeConflicts,
  });
} catch (err) {
  // TODO: Handle 'err' of type MergeConflict.GetMergeConflictsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mergeConflict
  .getMergeConflicts({ xAmzTarget: XAmzTargetGetMergeConflicts.CodeCommit20150413GetMergeConflicts })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetMergeConflicts](src/models/xamz-target-get-merge-conflicts.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mergeConflict.getMergeConflicts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MergeConflict.GetMergeConflictsError](src/resources/merge-conflict.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mergeConflict.getMergeConflicts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MergeConflict.GetMergeConflictsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>createPullRequestApprovalRule(request: Operations.CreatePullRequestApprovalRuleRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CreatePullRequestApprovalRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an approval rule for a pull request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.createPullRequestApprovalRule({
    xAmzTarget: XAmzTargetCreatePullRequestApprovalRule.CodeCommit20150413CreatePullRequestApprovalRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreatePullRequestApprovalRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createPullRequestApprovalRule({
    xAmzTarget: XAmzTargetCreatePullRequestApprovalRule.CodeCommit20150413CreatePullRequestApprovalRule,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreatePullRequestApprovalRule](src/models/xamz-target-create-pull-request-approval-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createPullRequestApprovalRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CreatePullRequestApprovalRuleError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createPullRequestApprovalRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CreatePullRequestApprovalRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createUnreferencedMergeCommit(request: Operations.CreateUnreferencedMergeCommitRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CreateUnreferencedMergeCommitError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an unreferenced commit that represents the result of merging two branches using a specified merge strategy. This can help you determine the outcome of a potential merge. This API cannot be used with the fast-forward merge strategy because that strategy does not create a merge commit. This unreferenced merge commit can only be accessed using the GetCommit API or through git commands such as git fetch. To retrieve this commit, you must specify its commit ID or otherwise reference it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.createUnreferencedMergeCommit({
    xAmzTarget: XAmzTargetCreateUnreferencedMergeCommit.CodeCommit20150413CreateUnreferencedMergeCommit,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateUnreferencedMergeCommitError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createUnreferencedMergeCommit({
    xAmzTarget: XAmzTargetCreateUnreferencedMergeCommit.CodeCommit20150413CreateUnreferencedMergeCommit,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateUnreferencedMergeCommit](src/models/xamz-target-create-unreferenced-merge-commit.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createUnreferencedMergeCommit(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CreateUnreferencedMergeCommitError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createUnreferencedMergeCommit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CreateUnreferencedMergeCommitError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCommentContent(request: Operations.DeleteCommentContentRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeleteCommentContentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the content of a comment made on a change, file, or commit in a repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deleteCommentContent({
    xAmzTarget: XAmzTargetDeleteCommentContent.CodeCommit20150413DeleteCommentContent,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteCommentContentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteCommentContent({ xAmzTarget: XAmzTargetDeleteCommentContent.CodeCommit20150413DeleteCommentContent })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteCommentContent](src/models/xamz-target-delete-comment-content.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteCommentContent(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeleteCommentContentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteCommentContent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeleteCommentContentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePullRequestApprovalRule(request: Operations.DeletePullRequestApprovalRuleRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeletePullRequestApprovalRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an approval rule from a specified pull request. Approval rules can be deleted from a pull request only if the pull request is open, and if the approval rule was created specifically for a pull request and not generated from an approval rule template associated with the repository where the pull request was created. You cannot delete an approval rule from a merged or closed pull request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deletePullRequestApprovalRule({
    xAmzTarget: XAmzTargetDeletePullRequestApprovalRule.CodeCommit20150413DeletePullRequestApprovalRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeletePullRequestApprovalRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deletePullRequestApprovalRule({
    xAmzTarget: XAmzTargetDeletePullRequestApprovalRule.CodeCommit20150413DeletePullRequestApprovalRule,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeletePullRequestApprovalRule](src/models/xamz-target-delete-pull-request-approval-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deletePullRequestApprovalRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeletePullRequestApprovalRuleError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deletePullRequestApprovalRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeletePullRequestApprovalRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePullRequestEvents(request: Operations.DescribePullRequestEventsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribePullRequestEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about one or more pull request events.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describePullRequestEvents({
    xAmzTarget: XAmzTargetDescribePullRequestEvents.CodeCommit20150413DescribePullRequestEvents,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribePullRequestEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describePullRequestEvents({
    xAmzTarget: XAmzTargetDescribePullRequestEvents.CodeCommit20150413DescribePullRequestEvents,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribePullRequestEvents](src/models/xamz-target-describe-pull-request-events.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describePullRequestEvents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribePullRequestEventsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describePullRequestEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribePullRequestEventsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>evaluatePullRequestApprovalRules(request: Operations.EvaluatePullRequestApprovalRulesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.EvaluatePullRequestApprovalRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Evaluates whether a pull request has met all the conditions specified in its associated approval rules.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.evaluatePullRequestApprovalRules({
    xAmzTarget: XAmzTargetAwsCodeCommitOperationsApi.CodeCommit20150413EvaluatePullRequestApprovalRules,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.EvaluatePullRequestApprovalRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .evaluatePullRequestApprovalRules({
    xAmzTarget: XAmzTargetAwsCodeCommitOperationsApi.CodeCommit20150413EvaluatePullRequestApprovalRules,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCodeCommitOperationsApi](src/models/xamz-target-aws-code-commit-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.evaluatePullRequestApprovalRules(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.EvaluatePullRequestApprovalRulesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.evaluatePullRequestApprovalRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.EvaluatePullRequestApprovalRulesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBlob(request: Operations.GetBlobRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetBlobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the base-64 encoded content of an individual blob in a repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getBlob({ xAmzTarget: XAmzTargetGetBlob.CodeCommit20150413GetBlob });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetBlobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getBlob({ xAmzTarget: XAmzTargetGetBlob.CodeCommit20150413GetBlob })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetBlob](src/models/xamz-target-get-blob.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getBlob(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetBlobError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getBlob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetBlobError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBlobDifferences(request: Operations.GetBlobDifferencesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetBlobDifferencesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a structured, line-level diff between two blob versions in a repository. The diff is returned as an ordered list of hunks, where each hunk represents a contiguous run of changed lines together with any surrounding unchanged context lines. Results are paginated. Use MaxResults and NextToken to retrieve additional pages. For the typical usage workflow, see GetDifferences.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getBlobDifferences({
    xAmzTarget: XAmzTargetGetBlobDifferences.CodeCommit20150413GetBlobDifferences,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetBlobDifferencesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getBlobDifferences({ xAmzTarget: XAmzTargetGetBlobDifferences.CodeCommit20150413GetBlobDifferences })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetBlobDifferences](src/models/xamz-target-get-blob-differences.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getBlobDifferences(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetBlobDifferencesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getBlobDifferences(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetBlobDifferencesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCommentReactions(request: Operations.GetCommentReactionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetCommentReactionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about reactions to a specified comment ID. Reactions from users who have been deleted will not be included in the count.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getCommentReactions({
    xAmzTarget: XAmzTargetGetCommentReactions.CodeCommit20150413GetCommentReactions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetCommentReactionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getCommentReactions({ xAmzTarget: XAmzTargetGetCommentReactions.CodeCommit20150413GetCommentReactions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCommentReactions](src/models/xamz-target-get-comment-reactions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getCommentReactions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetCommentReactionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getCommentReactions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetCommentReactionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDifferences(request: Operations.GetDifferencesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetDifferencesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the differences in a valid commit specifier (such as a branch, tag, HEAD, commit ID, or other fully qualified reference). Results can be limited to a specified path. For line-level diff details, pass the beforeBlob.blobId and afterBlob.blobId values from a Difference object to GetBlobDifferences.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getDifferences({
    xAmzTarget: XAmzTargetGetDifferences.CodeCommit20150413GetDifferences,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetDifferencesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getDifferences({ xAmzTarget: XAmzTargetGetDifferences.CodeCommit20150413GetDifferences })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDifferences](src/models/xamz-target-get-differences.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getDifferences(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetDifferencesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getDifferences(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetDifferencesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFolder(request: Operations.GetFolderRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetFolderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the contents of a specified folder in a repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getFolder({ xAmzTarget: XAmzTargetGetFolder.CodeCommit20150413GetFolder });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetFolderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getFolder({ xAmzTarget: XAmzTargetGetFolder.CodeCommit20150413GetFolder })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetFolder](src/models/xamz-target-get-folder.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getFolder(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetFolderError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getFolder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetFolderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMergeCommit(request: Operations.GetMergeCommitRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetMergeCommitError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a specified merge commit.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getMergeCommit({
    xAmzTarget: XAmzTargetGetMergeCommit.CodeCommit20150413GetMergeCommit,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetMergeCommitError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getMergeCommit({ xAmzTarget: XAmzTargetGetMergeCommit.CodeCommit20150413GetMergeCommit })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetMergeCommit](src/models/xamz-target-get-merge-commit.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getMergeCommit(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetMergeCommitError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getMergeCommit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetMergeCommitError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMergeOptions(request: Operations.GetMergeOptionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetMergeOptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the merge options available for merging two specified branches. For details about why a merge option is not available, use GetMergeConflicts or DescribeMergeConflicts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getMergeOptions({
    xAmzTarget: XAmzTargetGetMergeOptions.CodeCommit20150413GetMergeOptions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetMergeOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getMergeOptions({ xAmzTarget: XAmzTargetGetMergeOptions.CodeCommit20150413GetMergeOptions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetMergeOptions](src/models/xamz-target-get-merge-options.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getMergeOptions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetMergeOptionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getMergeOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetMergeOptionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPullRequestApprovalStates(request: Operations.GetPullRequestApprovalStatesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetPullRequestApprovalStatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the approval states for a specified pull request. Approval states only apply to pull requests that have one or more approval rules applied to them.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getPullRequestApprovalStates({
    xAmzTarget: XAmzTargetGetPullRequestApprovalStates.CodeCommit20150413GetPullRequestApprovalStates,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetPullRequestApprovalStatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getPullRequestApprovalStates({
    xAmzTarget: XAmzTargetGetPullRequestApprovalStates.CodeCommit20150413GetPullRequestApprovalStates,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetPullRequestApprovalStates](src/models/xamz-target-get-pull-request-approval-states.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getPullRequestApprovalStates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetPullRequestApprovalStatesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getPullRequestApprovalStates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetPullRequestApprovalStatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPullRequestOverrideState(request: Operations.GetPullRequestOverrideStateRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetPullRequestOverrideStateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about whether approval rules have been set aside (overridden) for a pull request, and if so, the Amazon Resource Name (ARN) of the user or identity that overrode the rules and their requirements for the pull request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getPullRequestOverrideState({
    xAmzTarget: XAmzTargetGetPullRequestOverrideState.CodeCommit20150413GetPullRequestOverrideState,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetPullRequestOverrideStateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getPullRequestOverrideState({
    xAmzTarget: XAmzTargetGetPullRequestOverrideState.CodeCommit20150413GetPullRequestOverrideState,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetPullRequestOverrideState](src/models/xamz-target-get-pull-request-override-state.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getPullRequestOverrideState(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetPullRequestOverrideStateError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getPullRequestOverrideState(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetPullRequestOverrideStateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssociatedApprovalRuleTemplatesForRepository(request: Operations.ListAssociatedApprovalRuleTemplatesForRepositoryRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListAssociatedApprovalRuleTemplatesForRepositoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all approval rule templates that are associated with a specified repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listAssociatedApprovalRuleTemplatesForRepository({
    xAmzTarget:
      XAmzTargetListAssociatedApprovalRuleTemplatesForRepository.CodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepository,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAssociatedApprovalRuleTemplatesForRepositoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAssociatedApprovalRuleTemplatesForRepository({
    xAmzTarget:
      XAmzTargetListAssociatedApprovalRuleTemplatesForRepository.CodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepository,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAssociatedApprovalRuleTemplatesForRepository](src/models/xamz-target-list-associated-approval-rule-templates-for-repository.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAssociatedApprovalRuleTemplatesForRepository(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListAssociatedApprovalRuleTemplatesForRepositoryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAssociatedApprovalRuleTemplatesForRepository(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListAssociatedApprovalRuleTemplatesForRepositoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBranches(request: Operations.ListBranchesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListBranchesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about one or more branches in a repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listBranches({ xAmzTarget: XAmzTargetListBranches.CodeCommit20150413ListBranches });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListBranchesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listBranches({ xAmzTarget: XAmzTargetListBranches.CodeCommit20150413ListBranches })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListBranches](src/models/xamz-target-list-branches.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listBranches(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListBranchesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listBranches(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListBranchesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFileCommitHistory(request: Operations.ListFileCommitHistoryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListFileCommitHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of commits and changes to a specified file.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listFileCommitHistory({
    xAmzTarget: XAmzTargetListFileCommitHistory.CodeCommit20150413ListFileCommitHistory,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListFileCommitHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listFileCommitHistory({
    xAmzTarget: XAmzTargetListFileCommitHistory.CodeCommit20150413ListFileCommitHistory,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListFileCommitHistory](src/models/xamz-target-list-file-commit-history.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listFileCommitHistory(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListFileCommitHistoryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listFileCommitHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListFileCommitHistoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: Operations.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about Amazon Web Servicestags for a specified Amazon Resource Name (ARN) in CodeCommit. For a list of valid resources in CodeCommit, see CodeCommit Resources and Operations in the CodeCommit User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.CodeCommit20150413ListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listTagsForResource({ xAmzTarget: XAmzTargetListTagsForResource.CodeCommit20150413ListTagsForResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListTagsForResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>mergeBranchesByFastForward(request: Operations.MergeBranchesByFastForwardRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.MergeBranchesByFastForwardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Merges two branches using the fast-forward merge strategy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.mergeBranchesByFastForward({
    xAmzTarget: XAmzTargetMergeBranchesByFastForward.CodeCommit20150413MergeBranchesByFastForward,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.MergeBranchesByFastForwardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .mergeBranchesByFastForward({
    xAmzTarget: XAmzTargetMergeBranchesByFastForward.CodeCommit20150413MergeBranchesByFastForward,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetMergeBranchesByFastForward](src/models/xamz-target-merge-branches-by-fast-forward.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.mergeBranchesByFastForward(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.MergeBranchesByFastForwardError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.mergeBranchesByFastForward(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.MergeBranchesByFastForwardError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>mergeBranchesBySquash(request: Operations.MergeBranchesBySquashRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.MergeBranchesBySquashError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Merges two branches using the squash merge strategy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.mergeBranchesBySquash({
    xAmzTarget: XAmzTargetMergeBranchesBySquash.CodeCommit20150413MergeBranchesBySquash,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.MergeBranchesBySquashError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .mergeBranchesBySquash({
    xAmzTarget: XAmzTargetMergeBranchesBySquash.CodeCommit20150413MergeBranchesBySquash,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetMergeBranchesBySquash](src/models/xamz-target-merge-branches-by-squash.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.mergeBranchesBySquash(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.MergeBranchesBySquashError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.mergeBranchesBySquash(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.MergeBranchesBySquashError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>mergeBranchesByThreeWay(request: Operations.MergeBranchesByThreeWayRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.MergeBranchesByThreeWayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Merges two specified branches using the three-way merge strategy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.mergeBranchesByThreeWay({
    xAmzTarget: XAmzTargetMergeBranchesByThreeWay.CodeCommit20150413MergeBranchesByThreeWay,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.MergeBranchesByThreeWayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .mergeBranchesByThreeWay({
    xAmzTarget: XAmzTargetMergeBranchesByThreeWay.CodeCommit20150413MergeBranchesByThreeWay,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetMergeBranchesByThreeWay](src/models/xamz-target-merge-branches-by-three-way.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.mergeBranchesByThreeWay(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.MergeBranchesByThreeWayError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.mergeBranchesByThreeWay(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.MergeBranchesByThreeWayError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>mergePullRequestByFastForward(request: Operations.MergePullRequestByFastForwardRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.MergePullRequestByFastForwardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the fast-forward merge strategy. If the merge is successful, it closes the pull request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.mergePullRequestByFastForward({
    xAmzTarget: XAmzTargetMergePullRequestByFastForward.CodeCommit20150413MergePullRequestByFastForward,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.MergePullRequestByFastForwardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .mergePullRequestByFastForward({
    xAmzTarget: XAmzTargetMergePullRequestByFastForward.CodeCommit20150413MergePullRequestByFastForward,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetMergePullRequestByFastForward](src/models/xamz-target-merge-pull-request-by-fast-forward.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.mergePullRequestByFastForward(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.MergePullRequestByFastForwardError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.mergePullRequestByFastForward(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.MergePullRequestByFastForwardError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>mergePullRequestBySquash(request: Operations.MergePullRequestBySquashRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.MergePullRequestBySquashError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the squash merge strategy. If the merge is successful, it closes the pull request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.mergePullRequestBySquash({
    xAmzTarget: XAmzTargetMergePullRequestBySquash.CodeCommit20150413MergePullRequestBySquash,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.MergePullRequestBySquashError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .mergePullRequestBySquash({
    xAmzTarget: XAmzTargetMergePullRequestBySquash.CodeCommit20150413MergePullRequestBySquash,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetMergePullRequestBySquash](src/models/xamz-target-merge-pull-request-by-squash.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.mergePullRequestBySquash(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.MergePullRequestBySquashError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.mergePullRequestBySquash(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.MergePullRequestBySquashError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>mergePullRequestByThreeWay(request: Operations.MergePullRequestByThreeWayRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.MergePullRequestByThreeWayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the three-way merge strategy. If the merge is successful, it closes the pull request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.mergePullRequestByThreeWay({
    xAmzTarget: XAmzTargetMergePullRequestByThreeWay.CodeCommit20150413MergePullRequestByThreeWay,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.MergePullRequestByThreeWayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .mergePullRequestByThreeWay({
    xAmzTarget: XAmzTargetMergePullRequestByThreeWay.CodeCommit20150413MergePullRequestByThreeWay,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetMergePullRequestByThreeWay](src/models/xamz-target-merge-pull-request-by-three-way.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.mergePullRequestByThreeWay(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.MergePullRequestByThreeWayError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.mergePullRequestByThreeWay(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.MergePullRequestByThreeWayError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>overridePullRequestApprovalRules(request: Operations.OverridePullRequestApprovalRulesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.OverridePullRequestApprovalRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets aside (overrides) all approval rule requirements for a specified pull request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.overridePullRequestApprovalRules({
    xAmzTarget: XAmzTargetOverridePullRequestApprovalRules.CodeCommit20150413OverridePullRequestApprovalRules,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.OverridePullRequestApprovalRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .overridePullRequestApprovalRules({
    xAmzTarget: XAmzTargetOverridePullRequestApprovalRules.CodeCommit20150413OverridePullRequestApprovalRules,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetOverridePullRequestApprovalRules](src/models/xamz-target-override-pull-request-approval-rules.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.overridePullRequestApprovalRules(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.OverridePullRequestApprovalRulesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.overridePullRequestApprovalRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.OverridePullRequestApprovalRulesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postCommentForComparedCommit(request: Operations.PostCommentForComparedCommitRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PostCommentForComparedCommitError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Posts a comment on the comparison between two commits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.postCommentForComparedCommit({
    xAmzTarget: XAmzTargetPostCommentForComparedCommit.CodeCommit20150413PostCommentForComparedCommit,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PostCommentForComparedCommitError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .postCommentForComparedCommit({
    xAmzTarget: XAmzTargetPostCommentForComparedCommit.CodeCommit20150413PostCommentForComparedCommit,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPostCommentForComparedCommit](src/models/xamz-target-post-comment-for-compared-commit.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.postCommentForComparedCommit(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PostCommentForComparedCommitError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.postCommentForComparedCommit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PostCommentForComparedCommitError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postCommentForPullRequest(request: Operations.PostCommentForPullRequestRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PostCommentForPullRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Posts a comment on a pull request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.postCommentForPullRequest({
    xAmzTarget: XAmzTargetPostCommentForPullRequest.CodeCommit20150413PostCommentForPullRequest,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PostCommentForPullRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .postCommentForPullRequest({
    xAmzTarget: XAmzTargetPostCommentForPullRequest.CodeCommit20150413PostCommentForPullRequest,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPostCommentForPullRequest](src/models/xamz-target-post-comment-for-pull-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.postCommentForPullRequest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PostCommentForPullRequestError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.postCommentForPullRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PostCommentForPullRequestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postCommentReply(request: Operations.PostCommentReplyRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PostCommentReplyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Posts a comment in reply to an existing comment on a comparison between commits or a pull request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.postCommentReply({
    xAmzTarget: XAmzTargetPostCommentReply.CodeCommit20150413PostCommentReply,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PostCommentReplyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .postCommentReply({ xAmzTarget: XAmzTargetPostCommentReply.CodeCommit20150413PostCommentReply })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPostCommentReply](src/models/xamz-target-post-comment-reply.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.postCommentReply(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PostCommentReplyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.postCommentReply(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PostCommentReplyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putCommentReaction(request: Operations.PutCommentReactionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutCommentReactionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or updates a reaction to a specified comment for the user whose identity is used to make the request. You can only add or update a reaction for yourself. You cannot add, modify, or delete a reaction for another user.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putCommentReaction({
    xAmzTarget: XAmzTargetPutCommentReaction.CodeCommit20150413PutCommentReaction,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutCommentReactionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putCommentReaction({ xAmzTarget: XAmzTargetPutCommentReaction.CodeCommit20150413PutCommentReaction })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutCommentReaction](src/models/xamz-target-put-comment-reaction.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putCommentReaction(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutCommentReactionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putCommentReaction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutCommentReactionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Operations.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or updates tags for a resource in CodeCommit. For a list of valid resources in CodeCommit, see CodeCommit Resources and Operations in the CodeCommit User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.tagResource({ xAmzTarget: XAmzTargetTagResource.CodeCommit20150413TagResource });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .tagResource({ xAmzTarget: XAmzTargetTagResource.CodeCommit20150413TagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Operations.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags for a resource in CodeCommit. For a list of valid resources in CodeCommit, see CodeCommit Resources and Operations in the CodeCommit User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.untagResource({
    xAmzTarget: XAmzTargetUntagResource.CodeCommit20150413UntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.CodeCommit20150413UntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UntagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateApprovalRuleTemplateContent(request: Operations.UpdateApprovalRuleTemplateContentRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateApprovalRuleTemplateContentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the content of an approval rule template. You can change the number of required approvals, the membership of the approval rule, and whether an approval pool is defined.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateApprovalRuleTemplateContent({
    xAmzTarget:
      XAmzTargetUpdateApprovalRuleTemplateContent.CodeCommit20150413UpdateApprovalRuleTemplateContent,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateApprovalRuleTemplateContentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateApprovalRuleTemplateContent({
    xAmzTarget:
      XAmzTargetUpdateApprovalRuleTemplateContent.CodeCommit20150413UpdateApprovalRuleTemplateContent,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateApprovalRuleTemplateContent](src/models/xamz-target-update-approval-rule-template-content.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateApprovalRuleTemplateContent(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateApprovalRuleTemplateContentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateApprovalRuleTemplateContent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateApprovalRuleTemplateContentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateApprovalRuleTemplateDescription(request: Operations.UpdateApprovalRuleTemplateDescriptionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateApprovalRuleTemplateDescriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the description for a specified approval rule template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateApprovalRuleTemplateDescription({
    xAmzTarget:
      XAmzTargetUpdateApprovalRuleTemplateDescription.CodeCommit20150413UpdateApprovalRuleTemplateDescription,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateApprovalRuleTemplateDescriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateApprovalRuleTemplateDescription({
    xAmzTarget:
      XAmzTargetUpdateApprovalRuleTemplateDescription.CodeCommit20150413UpdateApprovalRuleTemplateDescription,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateApprovalRuleTemplateDescription](src/models/xamz-target-update-approval-rule-template-description.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateApprovalRuleTemplateDescription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateApprovalRuleTemplateDescriptionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateApprovalRuleTemplateDescription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateApprovalRuleTemplateDescriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateApprovalRuleTemplateName(request: Operations.UpdateApprovalRuleTemplateNameRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateApprovalRuleTemplateNameError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the name of a specified approval rule template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateApprovalRuleTemplateName({
    xAmzTarget: XAmzTargetUpdateApprovalRuleTemplateName.CodeCommit20150413UpdateApprovalRuleTemplateName,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateApprovalRuleTemplateNameError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateApprovalRuleTemplateName({
    xAmzTarget: XAmzTargetUpdateApprovalRuleTemplateName.CodeCommit20150413UpdateApprovalRuleTemplateName,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateApprovalRuleTemplateName](src/models/xamz-target-update-approval-rule-template-name.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateApprovalRuleTemplateName(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateApprovalRuleTemplateNameError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateApprovalRuleTemplateName(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateApprovalRuleTemplateNameError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDefaultBranch(request: Operations.UpdateDefaultBranchRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateDefaultBranchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets or changes the default branch name for the specified repository. If you use this operation to change the default branch name to the current default branch name, a success message is returned even though the default branch did not change.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateDefaultBranch({
    xAmzTarget: XAmzTargetUpdateDefaultBranch.CodeCommit20150413UpdateDefaultBranch,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateDefaultBranchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateDefaultBranch({ xAmzTarget: XAmzTargetUpdateDefaultBranch.CodeCommit20150413UpdateDefaultBranch })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateDefaultBranch](src/models/xamz-target-update-default-branch.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateDefaultBranch(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateDefaultBranchError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateDefaultBranch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateDefaultBranchError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePullRequestApprovalRuleContent(request: Operations.UpdatePullRequestApprovalRuleContentRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdatePullRequestApprovalRuleContentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the structure of an approval rule created specifically for a pull request. For example, you can change the number of required approvers and the approval pool for approvers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updatePullRequestApprovalRuleContent({
    xAmzTarget:
      XAmzTargetUpdatePullRequestApprovalRuleContent.CodeCommit20150413UpdatePullRequestApprovalRuleContent,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdatePullRequestApprovalRuleContentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updatePullRequestApprovalRuleContent({
    xAmzTarget:
      XAmzTargetUpdatePullRequestApprovalRuleContent.CodeCommit20150413UpdatePullRequestApprovalRuleContent,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdatePullRequestApprovalRuleContent](src/models/xamz-target-update-pull-request-approval-rule-content.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updatePullRequestApprovalRuleContent(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdatePullRequestApprovalRuleContentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updatePullRequestApprovalRuleContent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdatePullRequestApprovalRuleContentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePullRequestApprovalState(request: Operations.UpdatePullRequestApprovalStateRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdatePullRequestApprovalStateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the state of a user's approval on a pull request. The user is derived from the signed-in account when the request is made.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updatePullRequestApprovalState({
    xAmzTarget: XAmzTargetUpdatePullRequestApprovalState.CodeCommit20150413UpdatePullRequestApprovalState,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdatePullRequestApprovalStateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updatePullRequestApprovalState({
    xAmzTarget: XAmzTargetUpdatePullRequestApprovalState.CodeCommit20150413UpdatePullRequestApprovalState,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdatePullRequestApprovalState](src/models/xamz-target-update-pull-request-approval-state.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updatePullRequestApprovalState(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdatePullRequestApprovalStateError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updatePullRequestApprovalState(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdatePullRequestApprovalStateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePullRequestDescription(request: Operations.UpdatePullRequestDescriptionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdatePullRequestDescriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Replaces the contents of the description of a pull request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updatePullRequestDescription({
    xAmzTarget: XAmzTargetUpdatePullRequestDescription.CodeCommit20150413UpdatePullRequestDescription,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdatePullRequestDescriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updatePullRequestDescription({
    xAmzTarget: XAmzTargetUpdatePullRequestDescription.CodeCommit20150413UpdatePullRequestDescription,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdatePullRequestDescription](src/models/xamz-target-update-pull-request-description.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updatePullRequestDescription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdatePullRequestDescriptionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updatePullRequestDescription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdatePullRequestDescriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePullRequestStatus(request: Operations.UpdatePullRequestStatusRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdatePullRequestStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the status of a pull request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updatePullRequestStatus({
    xAmzTarget: XAmzTargetUpdatePullRequestStatus.CodeCommit20150413UpdatePullRequestStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdatePullRequestStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updatePullRequestStatus({
    xAmzTarget: XAmzTargetUpdatePullRequestStatus.CodeCommit20150413UpdatePullRequestStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdatePullRequestStatus](src/models/xamz-target-update-pull-request-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updatePullRequestStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdatePullRequestStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updatePullRequestStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdatePullRequestStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePullRequestTitle(request: Operations.UpdatePullRequestTitleRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdatePullRequestTitleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Replaces the title of a pull request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updatePullRequestTitle({
    xAmzTarget: XAmzTargetUpdatePullRequestTitle.CodeCommit20150413UpdatePullRequestTitle,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdatePullRequestTitleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updatePullRequestTitle({
    xAmzTarget: XAmzTargetUpdatePullRequestTitle.CodeCommit20150413UpdatePullRequestTitle,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdatePullRequestTitle](src/models/xamz-target-update-pull-request-title.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updatePullRequestTitle(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdatePullRequestTitleError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updatePullRequestTitle(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdatePullRequestTitleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRepositoryDescription(request: Operations.UpdateRepositoryDescriptionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateRepositoryDescriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets or changes the comment or description for a repository. The description field for a repository accepts all HTML characters and all valid Unicode characters. Applications that do not HTML-encode the description and display it in a webpage can expose users to potentially malicious code. Make sure that you HTML-encode the description field in any application that uses this API to display the repository description on a webpage.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateRepositoryDescription({
    xAmzTarget: XAmzTargetUpdateRepositoryDescription.CodeCommit20150413UpdateRepositoryDescription,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateRepositoryDescriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateRepositoryDescription({
    xAmzTarget: XAmzTargetUpdateRepositoryDescription.CodeCommit20150413UpdateRepositoryDescription,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateRepositoryDescription](src/models/xamz-target-update-repository-description.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateRepositoryDescription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateRepositoryDescriptionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateRepositoryDescription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateRepositoryDescriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRepositoryEncryptionKey(request: Operations.UpdateRepositoryEncryptionKeyRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateRepositoryEncryptionKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the Key Management Service encryption key used to encrypt and decrypt a CodeCommit repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateRepositoryEncryptionKey({
    xAmzTarget: XAmzTargetUpdateRepositoryEncryptionKey.CodeCommit20150413UpdateRepositoryEncryptionKey,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateRepositoryEncryptionKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateRepositoryEncryptionKey({
    xAmzTarget: XAmzTargetUpdateRepositoryEncryptionKey.CodeCommit20150413UpdateRepositoryEncryptionKey,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateRepositoryEncryptionKey](src/models/xamz-target-update-repository-encryption-key.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateRepositoryEncryptionKey(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateRepositoryEncryptionKeyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateRepositoryEncryptionKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateRepositoryEncryptionKeyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRepositoryName(request: Operations.UpdateRepositoryNameRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateRepositoryNameError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Renames a repository. The repository name must be unique across the calling Amazon Web Services account. Repository names are limited to 100 alphanumeric, dash, and underscore characters, and cannot include certain characters. The suffix .git is prohibited. For more information about the limits on repository names, see Quotas in the CodeCommit User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateRepositoryName({
    xAmzTarget: XAmzTargetUpdateRepositoryName.CodeCommit20150413UpdateRepositoryName,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateRepositoryNameError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateRepositoryName({ xAmzTarget: XAmzTargetUpdateRepositoryName.CodeCommit20150413UpdateRepositoryName })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateRepositoryName](src/models/xamz-target-update-repository-name.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateRepositoryName(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateRepositoryNameError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateRepositoryName(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateRepositoryNameError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PullRequestApi

> Source: [PullRequestApi](src/resources/pull-request-api.ts)

<details>
<summary><code>createPullRequest(request: PullRequestApi.CreatePullRequestRequest, options?: RequestOptions): ApiPromise&lt;undefined, PullRequestApi.CreatePullRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a pull request in the specified repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pullRequestApi.createPullRequest({
    xAmzTarget: XAmzTargetAwsCodeCommitPullRequestApi.CodeCommit20150413CreatePullRequest,
  });
} catch (err) {
  // TODO: Handle 'err' of type PullRequestApi.CreatePullRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pullRequestApi
  .createPullRequest({
    xAmzTarget: XAmzTargetAwsCodeCommitPullRequestApi.CodeCommit20150413CreatePullRequest,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCodeCommitPullRequestApi](src/models/xamz-target-aws-code-commit-pull-request-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pullRequestApi.createPullRequest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PullRequestApi.CreatePullRequestError](src/resources/pull-request-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pullRequestApi.createPullRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PullRequestApi.CreatePullRequestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPullRequest(request: PullRequestApi.GetPullRequestRequest, options?: RequestOptions): ApiPromise&lt;undefined, PullRequestApi.GetPullRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about a pull request in a specified repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pullRequestApi.getPullRequest({
    xAmzTarget: XAmzTargetGetPullRequest.CodeCommit20150413GetPullRequest,
  });
} catch (err) {
  // TODO: Handle 'err' of type PullRequestApi.GetPullRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pullRequestApi
  .getPullRequest({ xAmzTarget: XAmzTargetGetPullRequest.CodeCommit20150413GetPullRequest })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetPullRequest](src/models/xamz-target-get-pull-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pullRequestApi.getPullRequest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PullRequestApi.GetPullRequestError](src/resources/pull-request-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pullRequestApi.getPullRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PullRequestApi.GetPullRequestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPullRequests(request: PullRequestApi.ListPullRequestsRequest, options?: RequestOptions): ApiPromise&lt;undefined, PullRequestApi.ListPullRequestsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of pull requests for a specified repository. The return list can be refined by pull request status or pull request author ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pullRequestApi.listPullRequests({
    xAmzTarget: XAmzTargetListPullRequests.CodeCommit20150413ListPullRequests,
  });
} catch (err) {
  // TODO: Handle 'err' of type PullRequestApi.ListPullRequestsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pullRequestApi
  .listPullRequests({ xAmzTarget: XAmzTargetListPullRequests.CodeCommit20150413ListPullRequests })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListPullRequests](src/models/xamz-target-list-pull-requests.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pullRequestApi.listPullRequests(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PullRequestApi.ListPullRequestsError](src/resources/pull-request-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pullRequestApi.listPullRequests(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PullRequestApi.ListPullRequestsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Repository

> Source: [Repository](src/resources/repository.ts)

<details>
<summary><code>batchGetRepositories(request: Repository.BatchGetRepositoriesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Repository.BatchGetRepositoriesApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about one or more repositories. The description field for a repository accepts all HTML characters and all valid Unicode characters. Applications that do not HTML-encode the description and display it in a webpage can expose users to potentially malicious code. Make sure that you HTML-encode the description field in any application that uses this API to display the repository description on a webpage.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.repository.batchGetRepositories({
    xAmzTarget: XAmzTargetAwsCodeCommitRepositoryApi.CodeCommit20150413BatchGetRepositories,
  });
} catch (err) {
  // TODO: Handle 'err' of type Repository.BatchGetRepositoriesApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.repository
  .batchGetRepositories({
    xAmzTarget: XAmzTargetAwsCodeCommitRepositoryApi.CodeCommit20150413BatchGetRepositories,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCodeCommitRepositoryApi](src/models/xamz-target-aws-code-commit-repository-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.repository.batchGetRepositories(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Repository.BatchGetRepositoriesApiError](src/resources/repository.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.repository.batchGetRepositories(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Repository.BatchGetRepositoriesApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createRepository(request: Repository.CreateRepositoryRequest, options?: RequestOptions): ApiPromise&lt;undefined, Repository.CreateRepositoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new, empty repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.repository.createRepository({
    xAmzTarget: XAmzTargetCreateRepository.CodeCommit20150413CreateRepository,
  });
} catch (err) {
  // TODO: Handle 'err' of type Repository.CreateRepositoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.repository
  .createRepository({ xAmzTarget: XAmzTargetCreateRepository.CodeCommit20150413CreateRepository })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateRepository](src/models/xamz-target-create-repository.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.repository.createRepository(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Repository.CreateRepositoryError](src/resources/repository.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.repository.createRepository(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Repository.CreateRepositoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRepository(request: Repository.DeleteRepositoryRequest, options?: RequestOptions): ApiPromise&lt;undefined, Repository.DeleteRepositoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a repository. If a specified repository was already deleted, a null repository ID is returned. Deleting a repository also deletes all associated objects and metadata. After a repository is deleted, all future push calls to the deleted repository fail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.repository.deleteRepository({
    xAmzTarget: XAmzTargetDeleteRepository.CodeCommit20150413DeleteRepository,
  });
} catch (err) {
  // TODO: Handle 'err' of type Repository.DeleteRepositoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.repository
  .deleteRepository({ xAmzTarget: XAmzTargetDeleteRepository.CodeCommit20150413DeleteRepository })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteRepository](src/models/xamz-target-delete-repository.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.repository.deleteRepository(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Repository.DeleteRepositoryError](src/resources/repository.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.repository.deleteRepository(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Repository.DeleteRepositoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRepository(request: Repository.GetRepositoryRequest, options?: RequestOptions): ApiPromise&lt;undefined, Repository.GetRepositoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a repository. The description field for a repository accepts all HTML characters and all valid Unicode characters. Applications that do not HTML-encode the description and display it in a webpage can expose users to potentially malicious code. Make sure that you HTML-encode the description field in any application that uses this API to display the repository description on a webpage.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.repository.getRepository({
    xAmzTarget: XAmzTargetGetRepository.CodeCommit20150413GetRepository,
  });
} catch (err) {
  // TODO: Handle 'err' of type Repository.GetRepositoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.repository
  .getRepository({ xAmzTarget: XAmzTargetGetRepository.CodeCommit20150413GetRepository })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRepository](src/models/xamz-target-get-repository.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.repository.getRepository(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Repository.GetRepositoryError](src/resources/repository.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.repository.getRepository(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Repository.GetRepositoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRepositories(request: Repository.ListRepositoriesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Repository.ListRepositoriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about one or more repositories.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.repository.listRepositories({
    xAmzTarget: XAmzTargetListRepositories.CodeCommit20150413ListRepositories,
  });
} catch (err) {
  // TODO: Handle 'err' of type Repository.ListRepositoriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.repository
  .listRepositories({ xAmzTarget: XAmzTargetListRepositories.CodeCommit20150413ListRepositories })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListRepositories](src/models/xamz-target-list-repositories.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.repository.listRepositories(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Repository.ListRepositoriesError](src/resources/repository.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.repository.listRepositories(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Repository.ListRepositoriesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRepositoriesForApprovalRuleTemplate(request: Repository.ListRepositoriesForApprovalRuleTemplateRequest, options?: RequestOptions): ApiPromise&lt;undefined, Repository.ListRepositoriesForApprovalRuleTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all repositories associated with the specified approval rule template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.repository.listRepositoriesForApprovalRuleTemplate({
    xAmzTarget:
      XAmzTargetListRepositoriesForApprovalRuleTemplate.CodeCommit20150413ListRepositoriesForApprovalRuleTemplate,
  });
} catch (err) {
  // TODO: Handle 'err' of type Repository.ListRepositoriesForApprovalRuleTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.repository
  .listRepositoriesForApprovalRuleTemplate({
    xAmzTarget:
      XAmzTargetListRepositoriesForApprovalRuleTemplate.CodeCommit20150413ListRepositoriesForApprovalRuleTemplate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListRepositoriesForApprovalRuleTemplate](src/models/xamz-target-list-repositories-for-approval-rule-template.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.repository.listRepositoriesForApprovalRuleTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Repository.ListRepositoriesForApprovalRuleTemplateError](src/resources/repository.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.repository.listRepositoriesForApprovalRuleTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Repository.ListRepositoriesForApprovalRuleTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RepositoryTriggerApi

> Source: [RepositoryTriggerApi](src/resources/repository-trigger-api.ts)

<details>
<summary><code>getRepositoryTriggers(request: RepositoryTriggerApi.GetRepositoryTriggersRequest, options?: RequestOptions): ApiPromise&lt;undefined, RepositoryTriggerApi.GetRepositoryTriggersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about triggers configured for a repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.repositoryTriggerApi.getRepositoryTriggers({
    xAmzTarget: XAmzTargetAwsCodeCommitRepositoryTriggerApi.CodeCommit20150413GetRepositoryTriggers,
  });
} catch (err) {
  // TODO: Handle 'err' of type RepositoryTriggerApi.GetRepositoryTriggersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.repositoryTriggerApi
  .getRepositoryTriggers({
    xAmzTarget: XAmzTargetAwsCodeCommitRepositoryTriggerApi.CodeCommit20150413GetRepositoryTriggers,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCodeCommitRepositoryTriggerApi](src/models/xamz-target-aws-code-commit-repository-trigger-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.repositoryTriggerApi.getRepositoryTriggers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RepositoryTriggerApi.GetRepositoryTriggersError](src/resources/repository-trigger-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.repositoryTriggerApi.getRepositoryTriggers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RepositoryTriggerApi.GetRepositoryTriggersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRepositoryTriggers(request: RepositoryTriggerApi.PutRepositoryTriggersRequest, options?: RequestOptions): ApiPromise&lt;undefined, RepositoryTriggerApi.PutRepositoryTriggersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Replaces all triggers for a repository. Used to create or delete triggers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.repositoryTriggerApi.putRepositoryTriggers({
    xAmzTarget: XAmzTargetPutRepositoryTriggers.CodeCommit20150413PutRepositoryTriggers,
  });
} catch (err) {
  // TODO: Handle 'err' of type RepositoryTriggerApi.PutRepositoryTriggersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.repositoryTriggerApi
  .putRepositoryTriggers({
    xAmzTarget: XAmzTargetPutRepositoryTriggers.CodeCommit20150413PutRepositoryTriggers,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutRepositoryTriggers](src/models/xamz-target-put-repository-triggers.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.repositoryTriggerApi.putRepositoryTriggers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RepositoryTriggerApi.PutRepositoryTriggersError](src/resources/repository-trigger-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.repositoryTriggerApi.putRepositoryTriggers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RepositoryTriggerApi.PutRepositoryTriggersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>testRepositoryTriggers(request: RepositoryTriggerApi.TestRepositoryTriggersRequest, options?: RequestOptions): ApiPromise&lt;undefined, RepositoryTriggerApi.TestRepositoryTriggersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tests the functionality of repository triggers by sending information to the trigger target. If real data is available in the repository, the test sends data from the last commit. If no data is available, sample data is generated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.repositoryTriggerApi.testRepositoryTriggers({
    xAmzTarget: XAmzTargetTestRepositoryTriggers.CodeCommit20150413TestRepositoryTriggers,
  });
} catch (err) {
  // TODO: Handle 'err' of type RepositoryTriggerApi.TestRepositoryTriggersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.repositoryTriggerApi
  .testRepositoryTriggers({
    xAmzTarget: XAmzTargetTestRepositoryTriggers.CodeCommit20150413TestRepositoryTriggers,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTestRepositoryTriggers](src/models/xamz-target-test-repository-triggers.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.repositoryTriggerApi.testRepositoryTriggers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RepositoryTriggerApi.TestRepositoryTriggersError](src/resources/repository-trigger-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.repositoryTriggerApi.testRepositoryTriggers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RepositoryTriggerApi.TestRepositoryTriggersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCodecommitError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

