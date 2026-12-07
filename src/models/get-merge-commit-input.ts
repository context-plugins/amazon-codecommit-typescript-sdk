import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conflictDetailLevelSchema, type ConflictDetailLevel } from "./conflict-detail-level.js";
import {
  conflictResolutionStrategySchema,
  type ConflictResolutionStrategy,
} from "./conflict-resolution-strategy.js";

export type GetMergeCommitInput = {
  /**
   * The name of the repository that contains the merge commit about which you want to get
   * information.
   */
  repositoryName: string;
  /**
   * The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for
   * example, a branch name or a full commit ID).
   */
  sourceCommitSpecifier: string;
  /**
   * The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for
   * example, a branch name or a full commit ID).
   */
  destinationCommitSpecifier: string;
  /**
   * The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which
   * returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL
   * is specified, a conflict is considered not mergeable if the same file in both branches has
   * differences on the same line.
   */
  conflictDetailLevel?: ConflictDetailLevel;
  /**
   * Specifies which branch to use when resolving conflicts, or whether to attempt automatically
   * merging two versions of a file. The default is NONE, which requires any conflicts to be
   * resolved manually before the merge operation is successful.
   */
  conflictResolutionStrategy?: ConflictResolutionStrategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMergeCommitInputSchema: Schema<GetMergeCommitInput> = s.object<GetMergeCommitInput>(
  {
    repositoryName: s.string(),
    sourceCommitSpecifier: s.string(),
    destinationCommitSpecifier: s.string(),
    conflictDetailLevel: s.optional(s.lazy(() => conflictDetailLevelSchema)),
    conflictResolutionStrategy: s.optional(s.lazy(() => conflictResolutionStrategySchema)),
  },
  { additionalProperties: s.json() },
);
