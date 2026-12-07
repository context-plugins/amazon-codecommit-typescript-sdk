import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deleteFileEntrySchema, type DeleteFileEntry } from "./delete-file-entry.js";
import { putFileEntrySchema, type PutFileEntry } from "./put-file-entry.js";
import { setFileModeEntrySchema, type SetFileModeEntry } from "./set-file-mode-entry.js";

export type CreateCommitInput = {
  /** The name of the repository where you create the commit. */
  repositoryName: string;
  /** The name of the branch where you create the commit. */
  branchName: string;
  /**
   * The ID of the commit that is the parent of the commit you create. Not required if this is an
   * empty repository.
   */
  parentCommitId?: string;
  /**
   * The name of the author who created the commit. This information is used as both the author and
   * committer for the commit.
   */
  authorName?: string;
  /** The email address of the person who created the commit. */
  email?: string;
  /**
   * The commit message you want to include in the commit. Commit messages are limited to 256 KB. If
   * no message is specified, a default message is used.
   */
  commitMessage?: string;
  /**
   * If the commit contains deletions, whether to keep a folder or folder structure if the changes
   * leave the folders empty. If true, a ..gitkeep file is created for empty folders. The default is
   * false.
   */
  keepEmptyFolders?: boolean;
  /** The files to add or update in this commit. */
  putFiles?: PutFileEntry[];
  /** The files to delete in this commit. These files still exist in earlier commits. */
  deleteFiles?: DeleteFileEntry[];
  /** The file modes to update for files in this commit. */
  setFileModes?: SetFileModeEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCommitInputSchema: Schema<CreateCommitInput> = s.object<CreateCommitInput>(
  {
    repositoryName: s.string(),
    branchName: s.string(),
    parentCommitId: s.optional(s.string()),
    authorName: s.optional(s.string()),
    email: s.optional(s.string()),
    commitMessage: s.optional(s.string()),
    keepEmptyFolders: s.optional(s.boolean()),
    putFiles: s.optional(s.array(s.lazy(() => putFileEntrySchema))),
    deleteFiles: s.optional(s.array(s.lazy(() => deleteFileEntrySchema))),
    setFileModes: s.optional(s.array(s.lazy(() => setFileModeEntrySchema))),
  },
  { additionalProperties: s.json() },
);
