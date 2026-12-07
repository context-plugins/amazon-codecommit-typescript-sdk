import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDifferencesInput = {
  /** The name of the repository where you want to get differences. */
  repositoryName: string;
  /**
   * The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for
   * example, the full commit ID). Optional. If not specified, all changes before the
   * afterCommitSpecifier value are shown. If you do not use beforeCommitSpecifier in your request,
   * consider limiting the results with maxResults.
   */
  beforeCommitSpecifier?: string;
  /** The branch, tag, HEAD, or other fully qualified reference used to identify a commit. */
  afterCommitSpecifier: string;
  /**
   * The file path in which to check for differences. Limits the results to this path. Can also be
   * used to specify the previous name of a directory or folder. If beforePath and afterPath are not
   * specified, differences are shown for all paths.
   */
  beforePath?: string;
  /**
   * The file path in which to check differences. Limits the results to this path. Can also be used
   * to specify the changed name of a directory or folder, if it has changed. If not specified,
   * differences are shown for all paths.
   */
  afterPath?: string;
  /** A non-zero, non-negative integer used to limit the number of returned results. */
  maxResults?: number;
  /**
   * An enumeration token that, when provided in a request, returns the next batch of the results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDifferencesInputSchema: Schema<GetDifferencesInput> = s.object<GetDifferencesInput>(
  {
    repositoryName: s.string(),
    beforeCommitSpecifier: s.optional(s.string()),
    afterCommitSpecifier: s.string(),
    beforePath: s.optional(s.string()),
    afterPath: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      maxResults: "MaxResults",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
