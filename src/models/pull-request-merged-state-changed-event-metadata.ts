import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mergeMetadataSchema, type MergeMetadata } from "./merge-metadata.js";

export type PullRequestMergedStateChangedEventMetadata = {
  /** The name of the repository where the pull request was created. */
  repositoryName?: string;
  /** The name of the branch that the pull request is merged into. */
  destinationReference?: string;
  mergeMetadata?: MergeMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pullRequestMergedStateChangedEventMetadataSchema: Schema<PullRequestMergedStateChangedEventMetadata> =
  s.object<PullRequestMergedStateChangedEventMetadata>(
    {
      repositoryName: s.optional(s.string()),
      destinationReference: s.optional(s.string()),
      mergeMetadata: s.optional(s.lazy(() => mergeMetadataSchema)),
    },
    { additionalProperties: s.json() },
  );
