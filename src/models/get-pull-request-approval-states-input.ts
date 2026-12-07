import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPullRequestApprovalStatesInput = {
  /** The system-generated ID for the pull request. */
  pullRequestId: string;
  /** The system-generated ID for the pull request revision. */
  revisionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPullRequestApprovalStatesInputSchema: Schema<GetPullRequestApprovalStatesInput> =
  s.object<GetPullRequestApprovalStatesInput>(
    {
      pullRequestId: s.string(),
      revisionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
