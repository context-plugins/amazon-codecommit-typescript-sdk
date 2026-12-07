import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetFolderInput = {
  /** The name of the repository. */
  repositoryName: string;
  /**
   * A fully qualified reference used to identify a commit that contains the version of the folder's
   * content to return. A fully qualified reference can be a commit ID, branch name, tag, or
   * reference such as HEAD. If no specifier is provided, the folder content is returned as it
   * exists in the HEAD commit.
   */
  commitSpecifier?: string;
  /**
   * The fully qualified path to the folder whose contents are returned, including the folder name.
   * For example, /examples is a fully-qualified path to a folder named examples that was created
   * off of the root directory (/) of a repository.
   */
  folderPath: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFolderInputSchema: Schema<GetFolderInput> = s.object<GetFolderInput>(
  {
    repositoryName: s.string(),
    commitSpecifier: s.optional(s.string()),
    folderPath: s.string(),
  },
  { additionalProperties: s.json() },
);
