import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conflictDetailLevelSchema, type ConflictDetailLevel } from "./conflict-detail-level.js";
import {
  conflictResolutionStrategySchema,
  type ConflictResolutionStrategy,
} from "./conflict-resolution-strategy.js";
import { mergeOptionSchema, type MergeOption } from "./merge-option.js";

export type GetMergeConflictsInput = {
  /** The name of the repository where the pull request was created. */
  repositoryName: string;
  /**
   * The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for
   * example, a branch name or a full commit ID).
   */
  destinationCommitSpecifier: string;
  /**
   * The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for
   * example, a branch name or a full commit ID).
   */
  sourceCommitSpecifier: string;
  /** The merge option or strategy you want to use to merge the code. */
  mergeOption: MergeOption;
  /**
   * The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which
   * returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL
   * is specified, a conflict is considered not mergeable if the same file in both branches has
   * differences on the same line.
   */
  conflictDetailLevel?: ConflictDetailLevel;
  /** The maximum number of files to include in the output. */
  maxConflictFiles?: number;
  /**
   * Specifies which branch to use when resolving conflicts, or whether to attempt automatically
   * merging two versions of a file. The default is NONE, which requires any conflicts to be
   * resolved manually before the merge operation is successful.
   */
  conflictResolutionStrategy?: ConflictResolutionStrategy;
  /**
   * An enumeration token that, when provided in a request, returns the next batch of the results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMergeConflictsInputSchema: Schema<GetMergeConflictsInput> = s.object<GetMergeConflictsInput>(
  {
    repositoryName: s.string(),
    destinationCommitSpecifier: s.string(),
    sourceCommitSpecifier: s.string(),
    mergeOption: mergeOptionSchema,
    conflictDetailLevel: s.optional(s.lazy(() => conflictDetailLevelSchema)),
    maxConflictFiles: s.optional(s.int()),
    conflictResolutionStrategy: s.optional(s.lazy(() => conflictResolutionStrategySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
