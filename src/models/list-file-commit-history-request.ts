import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListFileCommitHistoryRequest = {
  /** The name of the repository that contains the file. */
  repositoryName: string;
  /**
   * The fully quaified reference that identifies the commit that contains the file. For example,
   * you can specify a full commit ID, a tag, a branch name, or a reference such as refs/heads/main.
   * If none is provided, the head commit is used.
   */
  commitSpecifier?: string;
  /**
   * The full path of the file whose history you want to retrieve, including the name of the file.
   */
  filePath: string;
  /** A non-zero, non-negative integer used to limit the number of returned results. */
  maxResults?: number;
  /** An enumeration token that allows the operation to batch the results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFileCommitHistoryRequestSchema: Schema<ListFileCommitHistoryRequest> =
  s.object<ListFileCommitHistoryRequest>(
    {
      repositoryName: s.string(),
      commitSpecifier: s.optional(s.string()),
      filePath: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
