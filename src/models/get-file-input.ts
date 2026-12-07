import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetFileInput = {
  /** The name of the repository that contains the file. */
  repositoryName: string;
  /**
   * The fully quaified reference that identifies the commit that contains the file. For example,
   * you can specify a full commit ID, a tag, a branch name, or a reference such as refs/heads/main.
   * If none is provided, the head commit is used.
   */
  commitSpecifier?: string;
  /**
   * The fully qualified path to the file, including the full name and extension of the file. For
   * example, /examples/file.md is the fully qualified path to a file named file.md in a folder
   * named examples.
   */
  filePath: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFileInputSchema: Schema<GetFileInput> = s.object<GetFileInput>(
  {
    repositoryName: s.string(),
    commitSpecifier: s.optional(s.string()),
    filePath: s.string(),
  },
  { additionalProperties: s.json() },
);
