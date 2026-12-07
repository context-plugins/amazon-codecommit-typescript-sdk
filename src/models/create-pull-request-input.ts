import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetSchema, type Target } from "./target.js";

export type CreatePullRequestInput = {
  /**
   * The title of the pull request. This title is used to identify the pull request to other users
   * in the repository.
   */
  title: string;
  /** A description of the pull request. */
  description?: string;
  /**
   * The targets for the pull request, including the source of the code to be reviewed (the source
   * branch) and the destination where the creator of the pull request intends the code to be merged
   * after the pull request is closed (the destination branch).
   */
  targets: Target[];
  /**
   * A unique, client-generated idempotency token that, when provided in a request, ensures the
   * request cannot be repeated with a changed parameter. If a request is received with the same
   * parameters and a token is included, the request returns information about the initial request
   * that used that token. The Amazon Web ServicesSDKs prepopulate client request tokens. If you are
   * using an Amazon Web ServicesSDK, an idempotency token is created for you.
   */
  clientRequestToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPullRequestInputSchema: Schema<CreatePullRequestInput> = s.object<CreatePullRequestInput>(
  {
    title: s.string(),
    description: s.optional(s.string()),
    targets: s.array(s.lazy(() => targetSchema)),
    clientRequestToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
