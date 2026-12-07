import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileModePutFileInputSchema, type FileModePutFileInput } from "./file-mode-put-file-input.js";

export type PutFileInput = {
  /** The name of the repository where you want to add or update the file. */
  repositoryName: string;
  /**
   * The name of the branch where you want to add or update the file. If this is an empty
   * repository, this branch is created.
   */
  branchName: string;
  /** The content of the file, in binary object format. */
  fileContent: string;
  /**
   * The name of the file you want to add or update, including the relative path to the file in the
   * repository. If the path does not currently exist in the repository, the path is created as part
   * of adding the file.
   */
  filePath: string;
  /** The file mode permissions of the blob. Valid file mode permissions are listed here. */
  fileMode?: FileModePutFileInput;
  /**
   * The full commit ID of the head commit in the branch where you want to add or update the file.
   * If this is an empty repository, no commit ID is required. If this is not an empty repository, a
   * commit ID is required. The commit ID must match the ID of the head commit at the time of the
   * operation. Otherwise, an error occurs, and the file is not added or updated.
   */
  parentCommitId?: string;
  /**
   * A message about why this file was added or updated. Although it is optional, a message makes
   * the commit history for your repository more useful.
   */
  commitMessage?: string;
  /**
   * The name of the person adding or updating the file. Although it is optional, a name makes the
   * commit history for your repository more useful.
   */
  name?: string;
  /** An email address for the person adding or updating the file. */
  email?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putFileInputSchema: Schema<PutFileInput> = s.object<PutFileInput>(
  {
    repositoryName: s.string(),
    branchName: s.string(),
    fileContent: s.string(),
    filePath: s.string(),
    fileMode: s.optional(s.lazy(() => fileModePutFileInputSchema)),
    parentCommitId: s.optional(s.string()),
    commitMessage: s.optional(s.string()),
    name: s.optional(s.string()),
    email: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
