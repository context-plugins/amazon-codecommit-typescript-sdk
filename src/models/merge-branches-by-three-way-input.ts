import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conflictDetailLevelSchema, type ConflictDetailLevel } from "./conflict-detail-level.js";
import {
  conflictResolutionStrategySchema,
  type ConflictResolutionStrategy,
} from "./conflict-resolution-strategy.js";
import { conflictResolutionSchema, type ConflictResolution } from "./conflict-resolution.js";

export type MergeBranchesByThreeWayInput = {
  /** The name of the repository where you want to merge two branches. */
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
  /** The branch where the merge is applied. */
  targetBranch?: string;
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
  /**
   * The name of the author who created the commit. This information is used as both the author and
   * committer for the commit.
   */
  authorName?: string;
  /**
   * The email address of the person merging the branches. This information is used in the commit
   * information for the merge.
   */
  email?: string;
  /** The commit message to include in the commit information for the merge. */
  commitMessage?: string;
  /**
   * If the commit contains deletions, whether to keep a folder or folder structure if the changes
   * leave the folders empty. If true, a .gitkeep file is created for empty folders. The default is
   * false.
   */
  keepEmptyFolders?: boolean;
  conflictResolution?: ConflictResolution;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mergeBranchesByThreeWayInputSchema: Schema<MergeBranchesByThreeWayInput> =
  s.object<MergeBranchesByThreeWayInput>(
    {
      repositoryName: s.string(),
      sourceCommitSpecifier: s.string(),
      destinationCommitSpecifier: s.string(),
      targetBranch: s.optional(s.string()),
      conflictDetailLevel: s.optional(s.lazy(() => conflictDetailLevelSchema)),
      conflictResolutionStrategy: s.optional(s.lazy(() => conflictResolutionStrategySchema)),
      authorName: s.optional(s.string()),
      email: s.optional(s.string()),
      commitMessage: s.optional(s.string()),
      keepEmptyFolders: s.optional(s.boolean()),
      conflictResolution: s.optional(s.lazy(() => conflictResolutionSchema)),
    },
    { additionalProperties: s.json() },
  );
