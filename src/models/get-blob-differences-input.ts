import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetBlobDifferencesInput = {
  /** The name of the repository that contains the blobs to compare. */
  repositoryName: string;
  /**
   * The ID of the "after" (destination) blob in the diff. Typically the value of afterBlob.blobId
   * from a Difference object returned by GetDifferences.
   */
  afterBlobId: string;
  /**
   * The ID of the "before" (source) blob in the diff. Typically the value of beforeBlob.blobId from
   * a Difference object returned by GetDifferences. If you do not specify a value, the operation
   * returns a diff against an empty before-state. This is equivalent to treating the file as newly
   * added.
   */
  beforeBlobId?: string;
  /**
   * The number of unchanged lines of context to include before and after each block of changes in a
   * hunk. Valid values are 0 through 20. Defaults to 3.
   */
  contextLines?: number;
  /**
   * Specifies whether to ignore whitespace-only changes when computing the diff. When true, the
   * operation treats lines that differ only in whitespace as unchanged. Defaults to false.
   */
  ignoreWhitespace?: boolean;
  /**
   * The maximum number of DiffHunk entries to return in a single response page. Defaults to 100.
   */
  maxResults?: number;
  /** An enumeration token that returns the next batch of results when present in a request. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBlobDifferencesInputSchema: Schema<GetBlobDifferencesInput> =
  s.object<GetBlobDifferencesInput>(
    {
      repositoryName: s.string(),
      afterBlobId: s.string(),
      beforeBlobId: s.optional(s.string()),
      contextLines: s.optional(s.int()),
      ignoreWhitespace: s.optional(s.boolean()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
