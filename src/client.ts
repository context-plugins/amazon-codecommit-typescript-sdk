import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { ApprovalRuleTemplateApi } from "./resources/approval-rule-template-api.js";
import { Branch } from "./resources/branch.js";
import { CommentApi } from "./resources/comment-api.js";
import { CommitApi } from "./resources/commit-api.js";
import { FileApi } from "./resources/file-api.js";
import { MergeConflict } from "./resources/merge-conflict.js";
import { Operations } from "./resources/operations.js";
import { PullRequestApi } from "./resources/pull-request-api.js";
import { RepositoryTriggerApi } from "./resources/repository-trigger-api.js";
import { Repository } from "./resources/repository.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS CodeCommit. 8 operation(s).
 */
export class AmazonCodecommitClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #approvalRuleTemplateApi?: ApprovalRuleTemplateApi;
  #branch?: Branch;
  #commentApi?: CommentApi;
  #commitApi?: CommitApi;
  #fileApi?: FileApi;
  #mergeConflict?: MergeConflict;
  #operations?: Operations;
  #pullRequestApi?: PullRequestApi;
  #repository?: Repository;
  #repositoryTriggerApi?: RepositoryTriggerApi;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_CODECOMMIT_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonCodecommitClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get approvalRuleTemplateApi(): ApprovalRuleTemplateApi {
    return (this.#approvalRuleTemplateApi ??= new ApprovalRuleTemplateApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get branch(): Branch {
    return (this.#branch ??= new Branch(this.#rawClient, this.#servers, this.#auth));
  }

  get commentApi(): CommentApi {
    return (this.#commentApi ??= new CommentApi(this.#rawClient, this.#servers, this.#auth));
  }

  get commitApi(): CommitApi {
    return (this.#commitApi ??= new CommitApi(this.#rawClient, this.#servers, this.#auth));
  }

  get fileApi(): FileApi {
    return (this.#fileApi ??= new FileApi(this.#rawClient, this.#servers, this.#auth));
  }

  get mergeConflict(): MergeConflict {
    return (this.#mergeConflict ??= new MergeConflict(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get pullRequestApi(): PullRequestApi {
    return (this.#pullRequestApi ??= new PullRequestApi(this.#rawClient, this.#servers, this.#auth));
  }

  get repository(): Repository {
    return (this.#repository ??= new Repository(this.#rawClient, this.#servers, this.#auth));
  }

  get repositoryTriggerApi(): RepositoryTriggerApi {
    return (this.#repositoryTriggerApi ??= new RepositoryTriggerApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }
}
